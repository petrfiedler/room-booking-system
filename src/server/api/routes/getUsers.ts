import { procedure } from '../trpc';
import { getUsersSchema } from '@/validation';

export const getUsers = procedure.input(getUsersSchema).query(async ({ input, ctx }) => {
  const users = await ctx.db.user.findMany({
    where: {
      id: {
        in: input.ids,
      },
    },
  });

  return users;
});
