import { TRPCError } from '@trpc/server';
import { z } from 'zod';
import { getUserSchemaLoose } from '@/validation';
import { UserSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../procedures/authedProcedure';
import { parseLooseSchema } from '../parseLooseSchema';

export const getUser = authedProcedure
  .meta({ openapi: { enabled: true, method: 'GET', path: '/user', protect: true } })
  .input(getUserSchemaLoose)
  .output(UserSchema)
  .query(async ({ input, ctx }) => {
    const parsedIdParseResult = parseLooseSchema({
      input: input.id,
      schema: z.string(),
    });

    const group = await ctx.prisma.user.findUnique({
      where: {
        id: parsedIdParseResult,
      },
    });

    if (!group) throw new TRPCError({ code: 'NOT_FOUND', message: 'Group not found.' });

    return group;
  });
