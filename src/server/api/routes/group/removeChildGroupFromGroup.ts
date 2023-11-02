import { GroupSchema } from 'prisma/generated/zod';
import { removeChildGroupFromGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const removeChildGroupFromGroup = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/remove/group',
      protect: true,
    },
  })
  .input(removeChildGroupFromGroupSchema)
  .output(GroupSchema)
  .mutation(async ({ input, ctx }) => {
    const parentGroup = await ctx.prisma.group.update({
      where: {
        id: input.parentGroupId,
      },
      data: {
        groupChildren: {
          disconnect: {
            id: input.childGroupId,
          },
        },
      },
    });

    return parentGroup;
  });
