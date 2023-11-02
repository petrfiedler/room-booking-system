import { TRPCError } from '@trpc/server';
import { isAuthed } from './isAuthed';

export const isAdministrator = isAuthed.unstable_pipe(async ({ ctx, next }) => {
  if (!ctx.session.user.isAdministrator)
    throw new TRPCError({ code: 'FORBIDDEN' });

  return next({ ctx });
});
