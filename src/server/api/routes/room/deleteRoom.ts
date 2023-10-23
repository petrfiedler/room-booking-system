import { RoomSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { deleteRoomSchema } from '@/validation';
import { TRPCError } from '@trpc/server';

export const deleteRoom = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/delete',
      protect: true,
    },
  })
  .input(deleteRoomSchema)
  .output(RoomSchema)
  .mutation(async ({ input, ctx }) => {
    const roomOnUser = await ctx.prisma.roomOnUser.findFirst({
      where: {
        roomId: input.id,
        userId: ctx.session.user.id,
        isAdministrator: true,
      },
    });

    if (!roomOnUser) throw new TRPCError({ code: 'UNAUTHORIZED' });

    const room = await ctx.prisma.room.delete({
      where: {
        id: input.id,
      },
    });

    return room;
  });
