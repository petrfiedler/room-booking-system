import { TRPCError } from '@trpc/server';
import { middleware } from '../trpc';

export const isAuthed = middleware(({ ctx, next }) => {
  if (!ctx.test) throw new TRPCError({ code: 'UNAUTHORIZED' });
  if (!ctx.session?.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

  return next({
    ctx: {
      session: { ...ctx.session, session: ctx.session, test: ctx.test },
    },
  });
});
