import { RoomOnUserSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { addUserToRoomSchema } from '@/validation';
import { isUserAdminOfRoom } from '../../authentication/isUserAdminOfRoom';
import { TRPCError } from '@trpc/server';

export const addUserToRoom = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/adduser',
      protect: true,
    },
  })
  .input(addUserToRoomSchema)
  .output(RoomOnUserSchema)
  .mutation(async ({ input, ctx }) => {
    const hasPermissions = await isUserAdminOfRoom({
      room: { id: input.roomId },
      user: { id: ctx.session.user.id },
    });

    if (!hasPermissions)
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'User have to be admin of room',
      });

    const roomOnUser = await ctx.prisma.roomOnUser.create({
      data: {
        roomId: input.roomId,
        userId: input.userId,
      },
    });

    return roomOnUser;
  });
