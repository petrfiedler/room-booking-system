import { GroupSchema } from 'prisma/generated/zod';
import { createGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const createGroup = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/create',
      protect: true,
    },
  })
  .input(createGroupSchema)
  .output(GroupSchema)
  .mutation(async ({ input, ctx }) => {
    const group = await ctx.prisma.group.create({
      data: {
        name: input.name,
        parentGroupId: input.parentGroupId,
        users: {
          create: {
            userId: ctx.session.user.id,
            isAdministrator: true,
          },
        },
      },
    });

    return group;
  });
