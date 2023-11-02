import { GroupSchema } from 'prisma/generated/zod';
import { addChildGroupToGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const addChildGroupToGroup = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/add/group',
      protect: true,
    },
  })
  .input(addChildGroupToGroupSchema)
  .output(GroupSchema)
  .mutation(async ({ input, ctx }) => {
    const parentGroup = await ctx.prisma.group.update({
      where: {
        id: input.parentGroupId,
      },
      data: {
        groupChildren: {
          connect: {
            id: input.childGroupId,
          },
        },
      },
    });

    return parentGroup;
  });
