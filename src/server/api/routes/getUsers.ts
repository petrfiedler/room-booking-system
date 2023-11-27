import { z } from 'zod';
import { UserSchema } from 'prisma/generated/zod';
import { getUsersSchema } from '../../../validation';
import { publicProcedure } from '../procedures/publicProcedure';

export const getUsers = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/users/list',
      protect: true,
    },
  })
  .input(getUsersSchema)
  .output(z.array(UserSchema.omit({ password: true })))
  .query(async ({ input, ctx }) => {
    const users = await ctx.prisma.user.findMany({
      where: {
        id: {
          in: input.ids?.in,
          notIn: input.ids?.notIn,
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        emailVerified: true,
        isAdministrator: true,
        image: true,
      },
    });

    return users;
  });
