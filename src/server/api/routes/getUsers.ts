import { z } from 'zod';
import { getUsersSchemaLoose } from '@/validation';
import { UserSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../procedures/authedProcedure';
import { parseLooseSchema } from '../parseLooseSchema';

export const getUsers = authedProcedure
  .meta({ openapi: { enabled: true, method: 'GET', path: '/users', protect: true } })
  .input(getUsersSchemaLoose)
  .output(z.array(UserSchema))
  .query(async ({ input, ctx }) => {
    const parsedIdsParseResult = parseLooseSchema({
      input: input.ids,
      schema: z.array(z.string()),
    });

    const users = await ctx.prisma.user.findMany({
      where: {
        id: {
          in: parsedIdsParseResult,
        },
      },
    });

    return users;
  });
