import { TRPCError } from '@trpc/server';
import { getRoomSchema } from '@/validation';
import { RoomSchema } from 'prisma/generated/zod';
import { publicProcedure } from '../../procedures/publicProcedure';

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
  .output(RoomSchema)
  .query(async ({ input, ctx }) => {
    const room = await ctx.prisma.room.findFirst({
      where: {
        id: input.id,
      },
      include: {
        users: true,
      },
    });

    if (!room) throw new TRPCError({ code: 'NOT_FOUND' });

    if (room.isPublic === false && ctx.session === null)
      throw new TRPCError({ code: 'UNAUTHORIZED' });

    if (
      room.isPublic === false &&
      room.users.every(
        (roomOnUser) => roomOnUser.userId !== ctx.session?.user.id
      )
    )
      throw new TRPCError({ code: 'FORBIDDEN' });

    return room;
  });
