import { z } from 'zod';
import { authedProcedure } from './authedProcedure';
import { isUserInRoom } from '../authentication/isUserInRoom';
import { TRPCError } from '@trpc/server';

export const roomUserProcedure = authedProcedure
  .input(z.object({ id: z.string() }))
  .use(async ({ input, ctx, next }) => {
    const hasPermissions = await isUserInRoom({
      room: { id: input.id },
      user: ctx.session.user,
    });

    if (!hasPermissions) throw new TRPCError({ code: 'FORBIDDEN' });

    return next();
  });
