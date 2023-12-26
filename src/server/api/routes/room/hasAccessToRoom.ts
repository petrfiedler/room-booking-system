import { TRPCError } from '@trpc/server';
import { hasAccessToRoomSchema } from '@/validation';
import { publicProcedure } from '../../procedures/publicProcedure';
import { z } from 'zod';
import { isUserInRoom } from '../../authentication/isUserInRoom';

export const hasAccessToRoom = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/room/{roomId}/access',
      protect: true,
    },
  })
  .input(hasAccessToRoomSchema)
  .output(z.boolean())
  .query(async ({ input, ctx }) => {
    const room = await ctx.prisma.room.findFirst({
      where: {
        id: input.roomId,
      },
    });

    if (!room) throw new TRPCError({ code: 'NOT_FOUND' });

    if (!room.isLocked) return true;

    if (!ctx.session) return false;

    const roomPersmissions = await isUserInRoom({
      room,
      user: ctx.session.user,
    });

    if (!roomPersmissions) return false;

    if (roomPersmissions === 'ADMINISTRATOR') return true;

    const now = new Date();

    const userHasReservation = await ctx.prisma.roomBooking.count({
      where: {
        roomId: input.roomId,
        userId: ctx.session.user.id,
        bookFrom: {
          lte: now,
        },
        bookTo: {
          gte: now,
        },
      },
    });

    return userHasReservation > 0;
  });
