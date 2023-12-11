import { TRPCError } from '@trpc/server';
import { getUserSchema } from '@/validation';
import { AccountSchema, UserSchema } from 'prisma/generated/zod';
import { publicProcedure } from '../procedures/publicProcedure';
import { z } from 'zod';

export const getUser = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/user/{userId}',
      protect: true,
    },
  })
  .input(getUserSchema)
  .output(
    UserSchema.extend({
      accounts: z.array(AccountSchema),
    })
  )
  .query(async ({ input, ctx }) => {
    const user = await ctx.prisma.user.findUnique({
      where: {
        id: input.userId,
      },
      include: {
        accounts: true,
      },
    });

    if (!user)
      throw new TRPCError({ code: 'NOT_FOUND', message: 'User not found.' });

    return user;
  });
