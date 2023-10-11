import { TRPCError } from '@trpc/server';
import { procedure } from '../trpc';
import { getUserSchema } from '@/validation';

export const getUser = procedure.input(getUserSchema).query(async ({ input, ctx }) => {
  const user = await ctx.db.user.findUnique({
    where: {
      id: input.id,
    },
  });

  if (!user) throw new TRPCError({ code: 'NOT_FOUND', message: 'User not found.' });

  return user;
});
