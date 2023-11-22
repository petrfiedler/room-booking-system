import { TRPCError } from '@trpc/server';
import { getRoomSchema } from '@/validation';
import {
  GroupSchema,
  RoomBookingSchema,
  RoomOnUserSchema,
  RoomSchema,
} from 'prisma/generated/zod';
import { publicProcedure } from '../../procedures/publicProcedure';
import { z } from 'zod';

export const getRoom = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/get',
      protect: true,
    },
  })
  .input(getRoomSchema)
  .output(
    RoomSchema.extend({
      group: z.union([GroupSchema, z.null()]),
      bookings: z.array(RoomBookingSchema),
      users: z.array(RoomOnUserSchema),
    })
  )
  .query(async ({ input, ctx }) => {
    const room = await ctx.prisma.room.findFirst({
      where: {
        id: input.roomId,
      },
      include: {
        group: true,
        users: true,
        bookings: true,
      },
    });

    if (!room) throw new TRPCError({ code: 'NOT_FOUND' });

    if (room.isPublic === true) return room;

    if (!ctx.session) throw new TRPCError({ code: 'FORBIDDEN' });

    if (ctx.session.user.isAdministrator) return room;

    if (room.users.every((user) => user.userId !== ctx.session!.user.id))
      throw new TRPCError({ code: 'FORBIDDEN' });

    return room;
  });
