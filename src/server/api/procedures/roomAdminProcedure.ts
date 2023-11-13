import { z } from 'zod';
import { authedProcedure } from './authedProcedure';
import { isUserAdminOfRoom } from '../authentication/isUserAdminOfRoom';
import { TRPCError } from '@trpc/server';

export const roomAdminProcedure = authedProcedure
  .input(z.object({ roomId: z.string() }))
  .use(async ({ input, ctx, next }) => {
    const hasPermissions = await isUserAdminOfRoom({
      room: { id: input.roomId },
      user: ctx.session.user,
    });

    if (!hasPermissions) throw new TRPCError({ code: 'FORBIDDEN' });

    return next();
  });
