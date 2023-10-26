import { GroupOnUserSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { addUserToGroupSchema } from '@/validation';
import { isUserAdminOfGroup } from '../../authentication/isUserAdminOfGroup';
import { TRPCError } from '@trpc/server';

export const addUserToGroup = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/adduser',
      protect: true,
    },
  })
  .input(addUserToGroupSchema)
  .output(GroupOnUserSchema)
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

    const groupOnUser = await ctx.prisma.groupOnUser.create({
      data: {
        groupId: input.groupId,
        userId: input.userId,
      },
    });

    return groupOnUser;
  });
