import { GroupSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { deleteGroupSchema } from '@/validation';
import { TRPCError } from '@trpc/server';

export const deleteGroup = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/delete',
      protect: true,
    },
  })
  .input(deleteGroupSchema)
  .output(GroupSchema)
  .mutation(async ({ input, ctx }) => {
    const groupOnUser = await ctx.prisma.groupOnUser.findFirst({
      where: {
        groupId: input.id,
        userId: ctx.session.user.id,
        isAdministrator: true,
      },
    });

    if (!groupOnUser) throw new TRPCError({ code: 'UNAUTHORIZED' });

    const group = await ctx.prisma.group.delete({
      where: {
        id: input.id,
      },
    });

    return group;
  });
