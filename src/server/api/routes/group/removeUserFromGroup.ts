import { GroupOnUserSchema } from 'prisma/generated/zod';
import { removeUserFromGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const removeUserFromGroup = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/remove/user',
      protect: true,
    },
  })
  .input(removeUserFromGroupSchema)
  .output(GroupOnUserSchema)
  .mutation(async ({ input, ctx }) => {
    const groupOnUser = await ctx.prisma.groupOnUser.delete({
      where: {
        userId_groupId: {
          userId: input.userId,
          groupId: input.groupId,
        },
      },
    });

    return groupOnUser;
  });
