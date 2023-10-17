import { z } from 'zod';
import { getGroupsSchemaLoose } from '@/validation';
import { GroupSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../procedures/authedProcedure';
import { parseLooseSchema } from '../parseLooseSchema';

export const getGroups = authedProcedure
  .meta({ openapi: { enabled: true, method: 'GET', path: '/groups', protect: true } })
  .input(getGroupsSchemaLoose)
  .output(z.array(GroupSchema))
  .query(async ({ input, ctx }) => {
    const parsedIdsParseResult = parseLooseSchema({
      input: input.ids,
      schema: z.array(z.string()),
    });

    const users = await ctx.prisma.group.findMany({
      where: {
        id: {
          in: parsedIdsParseResult,
        },
      },
    });

    return users;
  });
