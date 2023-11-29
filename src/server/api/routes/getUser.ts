import { TRPCError } from '@trpc/server';
import { getUserSchema } from '@/validation';
import { UserSchema } from 'prisma/generated/zod';
import { publicProcedure } from '../procedures/publicProcedure';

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
  .output(UserSchema)
  .query(async ({ input, ctx }) => {
    const user = await ctx.prisma.user.findUnique({
      where: {
        id: input.userId,
      },
    });

    if (!user)
      throw new TRPCError({ code: 'NOT_FOUND', message: 'User not found.' });

    return user;
  });
