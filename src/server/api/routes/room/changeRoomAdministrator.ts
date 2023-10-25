import { RoomOnUserSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { changeRoomAdministratorSchema } from '@/validation';
import { TRPCError } from '@trpc/server';
import { isUserAdminOfGroup } from '../../authentication/isUserAdminOfGroup';

export const changeRoomAdministrator = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/changeadministrator',
      protect: true,
    },
  })
  .input(changeRoomAdministratorSchema)
  .output(RoomOnUserSchema)
  .mutation(async ({ input, ctx }) => {
    const hasPermissions = isUserAdminOfGroup({
      group: { id: input.groupId },
      user: { id: ctx.session.user.id },
    });

    if (!hasPermissions)
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'User has to be admin of group',
      });

    const roomOnGroup = await ctx.prisma.roomOnGroup.findFirst({
      where: {
        roomId: input.roomId,
        groupId: input.groupId,
      },
    });

    if (!roomOnGroup)
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: 'Room does not exists in this group',
      });

    const oldAdministratorRoomOnUser = await ctx.prisma.roomOnUser.findFirst({
      where: {
        roomId: input.roomId,
        isAdministrator: true,
      },
    });

    if (oldAdministratorRoomOnUser)
      await ctx.prisma.roomOnUser.update({
        where: {
          id: oldAdministratorRoomOnUser.id,
        },
        data: {
          isAdministrator: false,
        },
      });

    const newAdministratorRoomOnUser = await ctx.prisma.roomOnUser.findFirst({
      where: {
        roomId: input.roomId,
        userId: input.userId,
      },
    });

    if (!newAdministratorRoomOnUser)
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'User is not in this room',
      });

    await ctx.prisma.roomOnUser.update({
      where: {
        id: newAdministratorRoomOnUser.id,
      },
      data: {
        isAdministrator: true,
      },
    });

    return newAdministratorRoomOnUser;
  });
