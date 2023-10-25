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
        isPublic: true,
      },
    });

    const userRoom = await ctx.prisma.roomOnUser.findFirst({
      where: {
        roomId: input.id,
        userId: ctx.session?.user.id,
      },
      include: {
        room: true,
      },
    });

    if (!room && !userRoom)
      throw new TRPCError({ code: 'NOT_FOUND', message: 'Room not found.' });

    return (room ?? userRoom?.room)!;
  });
