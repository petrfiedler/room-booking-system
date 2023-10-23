import { z } from 'zod';
import { getGroupsSchema } from '@/validation';
import { GroupSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';

export const getGroups = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/groups/list',
      protect: true,
    },
  })
  .input(getGroupsSchema)
  .output(z.array(GroupSchema))
  .query(async ({ input, ctx }) => {
    const users = await ctx.prisma.group.findMany({
      where: {
        id: {
          in: input.ids,
        },
      },
    });

    return users;
  });
