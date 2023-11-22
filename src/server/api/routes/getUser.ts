import { TRPCError } from '@trpc/server';
import { getUserSchema } from '@/validation';
import { UserSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../procedures/authedProcedure';

export const getUser = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/user/get',
      protect: true,
    },
  })
  .input(getUserSchema)
  .output(UserSchema)
  .query(async ({ input, ctx }) => {
    const group = await ctx.prisma.user.findUnique({
      where: {
        id: input.userId,
      },
    });

    if (!group)
      throw new TRPCError({ code: 'NOT_FOUND', message: 'Group not found.' });

    return group;
  });
