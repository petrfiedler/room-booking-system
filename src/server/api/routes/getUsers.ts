import { z } from 'zod';
import { UserSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../procedures/authedProcedure';
import { getUsersSchema } from '../../../validation';

export const getUsers = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/users/list',
      protect: true,
    },
  })
  .input(getUsersSchema)
  .output(z.array(UserSchema))
  .query(async ({ input, ctx }) => {
    const users = await ctx.prisma.user.findMany({
      where: {
        id: {
          in: input.ids?.in,
          notIn: input.ids?.notIn,
        },
      },
    });

    return users;
  });
