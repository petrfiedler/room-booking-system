import { GroupOnUserSchema } from 'prisma/generated/zod';
import { removeGroupAdministratorSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const removeGroupAdministrator = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/remove/administrator',
      protect: true,
    },
  })
  .input(removeGroupAdministratorSchema)
  .output(GroupOnUserSchema)
  .mutation(async ({ input, ctx }) => {
    const oldAdministrator = await ctx.prisma.groupOnUser.update({
      where: {
        isAdministrator_groupId: {
          groupId: input.groupId,
          isAdministrator: true,
        },
      },
      data: {
        isAdministrator: false,
      },
    });

    return oldAdministrator;
  });
