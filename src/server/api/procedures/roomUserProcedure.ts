import { z } from 'zod';
import { authedProcedure } from './authedProcedure';
import { isUserInRoom } from '../authentication/isUserInRoom';
import { TRPCError } from '@trpc/server';

export const roomUserProcedureUserIdCanOnlyAdministrator = authedProcedure
  .input(z.object({ roomId: z.string(), userId: z.string().optional() }))
  .use(async ({ input, ctx, next }) => {
    const userInRoom = await isUserInRoom({
      room: { id: input.roomId },
      user: ctx.session.user,
    });

    if (!userInRoom) throw new TRPCError({ code: 'FORBIDDEN' });

    if (input.userId && userInRoom !== 'ADMINISTRATOR')
      throw new TRPCError({ code: 'FORBIDDEN' });

    return next();
  });

export const roomUserProcedureUserIdCanAny = authedProcedure
  .input(z.object({ roomId: z.string(), userId: z.string().optional() }))
  .use(async ({ input, ctx, next }) => {
    const userInRoom = await isUserInRoom({
      room: { id: input.roomId },
      user: ctx.session.user,
    });

    if (!userInRoom) throw new TRPCError({ code: 'FORBIDDEN' });

    return next();
  });
