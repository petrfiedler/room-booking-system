import { TRPCError } from '@trpc/server';
import { z } from 'zod';
import { getGroupSchemaLoose } from '@/validation';
import { GroupSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../procedures/authedProcedure';
import { parseLooseSchema } from '../parseLooseSchema';

export const getGroup = authedProcedure
  .meta({ openapi: { enabled: true, method: 'GET', path: '/group', protect: true } })
  .input(getGroupSchemaLoose)
  .output(GroupSchema)
  .query(async ({ input, ctx }) => {
    const parsedIdParseResult = parseLooseSchema({
      input: input.id,
      schema: z.string(),
    });

    const group = await ctx.prisma.group.findUnique({
      where: {
        id: parsedIdParseResult,
      },
    });

    if (!group) throw new TRPCError({ code: 'NOT_FOUND', message: 'Group not found.' });

    return group;
  });
