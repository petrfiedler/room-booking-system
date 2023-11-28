import { z } from 'zod';
import { UserSchema } from 'prisma/generated/zod';
import { publicProcedure } from '../procedures/publicProcedure';

export const getUsers = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/users',
      protect: true,
    },
  })
  .input(z.void())
  .output(z.array(UserSchema.omit({ password: true })))
  .query(async ({ ctx }) => {
    const users = await ctx.prisma.user.findMany({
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
