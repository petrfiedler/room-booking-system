import { TRPCError } from '@trpc/server';
import { isAuthed } from './isAuthed';

export const isGroupUser = isAuthed.unstable_pipe(async ({ ctx, next }) => {
  const groupOnUser = await ctx.prisma.groupOnUser.findFirst({
    where: {
      user: {
        id: ctx.session.user.id,
      },
    },
  });

  if (!groupOnUser) throw new TRPCError({ code: 'UNAUTHORIZED' });

  return next({ ctx });
});
