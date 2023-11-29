import { GroupSchema } from 'prisma/generated/zod';
import { deleteGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const deleteGroup = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'DELETE',
      path: '/group/{groupId}',
      protect: true,
    },
  })
  .input(deleteGroupSchema)
  .output(GroupSchema)
  .mutation(async ({ input, ctx }) => {
    const group = await ctx.prisma.group.delete({
      where: {
        id: input.groupId,
      },
    });

    return group;
  });
