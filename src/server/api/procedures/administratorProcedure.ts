import { TRPCError } from '@trpc/server';
import { authedProcedure } from './authedProcedure';

export const administratorProcedure = authedProcedure.use(({ ctx, next }) => {
  if (!ctx.session.user.isAdministrator)
    throw new TRPCError({ code: 'FORBIDDEN' });

  return next();
});
