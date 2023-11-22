import { TRPCError } from '@trpc/server';
import { publicProcedure } from './publicProcedure';

export const authedProcedure = publicProcedure.use(({ ctx, next }) => {
  if (!ctx.session?.user) throw new TRPCError({ code: 'UNAUTHORIZED' });

  return next({
    ctx: {
      session: { ...ctx.session },
    },
  });
});
