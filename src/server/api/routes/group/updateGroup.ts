import { GroupSchema } from 'prisma/generated/zod';
import { updateGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const updateGroup = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/update',
      protect: true,
    },
  })
  .input(updateGroupSchema)
  .output(GroupSchema)
  .mutation(async ({ input, ctx }) => {
    const group = await ctx.prisma.group.update({
      where: {
        id: input.id,
      },
      data: {
        parentGroupId: input.parentGroupId,
        name: input.name,
      },
    });

    return group;
  });
