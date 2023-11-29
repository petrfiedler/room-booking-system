import { RoomSchema } from 'prisma/generated/zod';
import { deleteRoomSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const deleteRoom = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'DELETE',
      path: '/room/{roomId}',
      protect: true,
    },
  })
  .input(deleteRoomSchema)
  .output(RoomSchema)
  .mutation(async ({ input, ctx }) => {
    const room = await ctx.prisma.room.delete({
      where: {
        id: input.roomId,
      },
    });

    return room;
  });
