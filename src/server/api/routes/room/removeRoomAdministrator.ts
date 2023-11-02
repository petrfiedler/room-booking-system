import { RoomOnUserSchema } from 'prisma/generated/zod';
import { removeRoomAdministratorSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const removeRoomAdministrator = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/remove/administrator',
      protect: true,
    },
  })
  .input(removeRoomAdministratorSchema)
  .output(RoomOnUserSchema)
  .mutation(async ({ input, ctx }) => {
    const oldAdministrator = await ctx.prisma.roomOnUser.update({
      where: {
        isAdministrator_roomId: {
          roomId: input.roomId,
          isAdministrator: true,
        },
      },
      data: {
        isAdministrator: false,
      },
    });

    return oldAdministrator;
  });
