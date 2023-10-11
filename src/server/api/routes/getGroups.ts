import { procedure } from '../trpc';
import { getGroupsSchema } from '@/validation';

export const getGroups = procedure.input(getGroupsSchema).query(async ({ input, ctx }) => {
  const groups = await ctx.db.user.findMany({
    where: {
      id: {
        in: input.ids,
      },
    },
  });

  return groups;
});
