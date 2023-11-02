import { RoomOnGroupSchema } from 'prisma/generated/zod';
import { removeRoomFromGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const removeRoomFromGroup = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/remove/room',
      protect: true,
    },
  })
  .input(removeRoomFromGroupSchema)
  .output(RoomOnGroupSchema)
  .mutation(async ({ input, ctx }) => {
    const roomOnGroup = await ctx.prisma.roomOnGroup.delete({
      where: {
        roomId_groupId: {
          roomId: input.roomId,
          groupId: input.groupId,
        },
      },
    });

    return roomOnGroup;
  });
