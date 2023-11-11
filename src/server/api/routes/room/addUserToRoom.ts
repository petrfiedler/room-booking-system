import { RoomOnUserSchema } from 'prisma/generated/zod';
import { addUserToRoomSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';
import { prismaTrpcErrorMapper } from '@/server/error';

export const addUserToRoom = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/add/user',
      protect: true,
    },
  })
  .input(addUserToRoomSchema)
  .output(RoomOnUserSchema)
  .mutation(async ({ input, ctx }) => {
    const roomOnUser = await ctx.prisma.roomOnUser
      .create({
        data: {
          roomId: input.roomId,
          userId: input.userId,
        },
      })
      .catch(prismaTrpcErrorMapper);

    return roomOnUser;
  });
