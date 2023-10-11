import { TRPCError } from '@trpc/server';
import { procedure } from '../trpc';
import { getGroupSchema } from '@/validation';

export const getGroup = procedure.input(getGroupSchema).query(async ({ input, ctx }) => {
  const group = await ctx.db.user.findUnique({
    where: {
      id: input.id,
    },
  });

  if (!group) throw new TRPCError({ code: 'NOT_FOUND', message: 'Group not found.' });

  return group;
});
