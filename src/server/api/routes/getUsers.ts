import { z } from 'zod';
import { procedure } from '../trpc';
import { getUsersSchema } from '@/validation';
import { UserSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../procedures/authedProcedure';

export const getUsers = authedProcedure
  .meta({ openapi: { enabled: true, method: 'POST', path: '/users', protect: true } })
  .input(getUsersSchema)
  .output(z.array(UserSchema))
  .query(async ({ input, ctx }) => {
    const users = await ctx.db.user.findMany({
      where: {
        id: {
          in: input.ids,
        },
      },
    });

    return users;
  });
