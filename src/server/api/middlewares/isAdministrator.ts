import { TRPCError } from '@trpc/server';
import { isAuthed } from './isAuthed';

export const isAdministrator = isAuthed.unstable_pipe(async ({ ctx, next }) => {
  const administratorUser = await ctx.prisma.user.findFirst({
    where: {
      id: ctx.session.user.id,
      isAdministrator: true,
    },
  });

  if (!administratorUser) throw new TRPCError({ code: 'UNAUTHORIZED' });

  return next({ ctx });
});
