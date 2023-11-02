import { GroupOnUserSchema } from 'prisma/generated/zod';
import { upsertGroupAdministratorSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const upsertGroupAdministrator = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/upsert/administrator',
      protect: true,
    },
  })
  .input(upsertGroupAdministratorSchema)
  .output(GroupOnUserSchema)
  .mutation(async ({ input, ctx }) => {
    const oldAdministrator = await ctx.prisma.groupOnUser.findFirst({
      where: {
        groupId: input.groupId,
        isAdministrator: true,
      },
    });

    if (oldAdministrator) {
      await ctx.prisma.groupOnUser.update({
        where: {
          id: oldAdministrator.id,
        },
        data: {
          isAdministrator: false,
        },
      });
    }

    const newAdministrator = await ctx.prisma.groupOnUser.upsert({
      where: {
        userId_groupId: {
          userId: input.userId,
          groupId: input.groupId,
        },
      },
      update: {
        isAdministrator: true,
      },
      create: {
        isAdministrator: true,
        userId: input.userId,
        groupId: input.groupId,
      },
    });

    return newAdministrator;
  });
