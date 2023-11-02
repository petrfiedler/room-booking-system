import { RoomOnUserSchema } from 'prisma/generated/zod';
import { removeUserFromRoomSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const removeUserFromRoom = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/remove/user',
      protect: true,
    },
  })
  .input(removeUserFromRoomSchema)
  .output(RoomOnUserSchema)
  .mutation(async ({ input, ctx }) => {
    const roomOnUser = await ctx.prisma.roomOnUser.delete({
      where: {
        userId_roomId: {
          userId: input.userId,
          roomId: input.roomId,
        },
      },
    });

    return roomOnUser;
  });
