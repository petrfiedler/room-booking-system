import { GroupOnUserSchema } from 'prisma/generated/zod';
import { addUserToGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const addUserToGroup = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/add/user',
      protect: true,
    },
  })
  .input(addUserToGroupSchema)
  .output(GroupOnUserSchema)
  .mutation(async ({ input, ctx }) => {
    const groupOnUser = await ctx.prisma.groupOnUser.create({
      data: {
        groupId: input.groupId,
        userId: input.userId,
      },
    });

    return groupOnUser;
  });
