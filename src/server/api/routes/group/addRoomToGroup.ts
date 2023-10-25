import { RoomOnGroupSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { addRoomToGroupSchema } from '@/validation';
import { isUserAdminOfGroup } from '../../authentication/isUserAdminOfGroup';
import { TRPCError } from '@trpc/server';

export const addRoomToGroup = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/addroom',
      protect: true,
    },
  })
  .input(addRoomToGroupSchema)
  .output(RoomOnGroupSchema)
  .mutation(async ({ input, ctx }) => {
    const hasPermissions = await isUserAdminOfGroup({
      group: { id: input.groupId },
      user: { id: ctx.session.user.id },
    });

    if (!hasPermissions)
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'User have to be admin of group',
      });

    const roomOnGroup = await ctx.prisma.roomOnGroup.create({
      data: {
        roomId: input.roomId,
        groupId: input.groupId,
      },
    });

    return roomOnGroup;
  });
