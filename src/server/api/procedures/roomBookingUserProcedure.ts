import { z } from 'zod';
import { authedProcedure } from './authedProcedure';
import { isUserInRoom } from '../authentication/isUserInRoom';
import { TRPCError } from '@trpc/server';
import { isUserAdminInRoom } from '../authentication/isUserAdminInRoom';

export const roomBookingUserProcedure = authedProcedure
  .input(z.object({ roomId: z.string() }))
  .use(async ({ input, ctx, next }) => {
    const hasPermissions = await isUserInRoom({
      room: { id: input.roomId },
      user: ctx.session.user,
    });

    const isAdministratorInRoom = await isUserAdminInRoom({
      room: { id: input.roomId },
      user: ctx.session.user,
    });

    if (!hasPermissions) throw new TRPCError({ code: 'FORBIDDEN' });

    return next({
      ctx: {
        session: {
          ...ctx.session,
          isAdministratorInRoom,
        },
      },
    });
  });
