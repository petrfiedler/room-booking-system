import { z } from 'zod';
import { authedProcedure } from './authedProcedure';
import { isUserInRoom } from '../authentication/isUserInRoom';
import { TRPCError } from '@trpc/server';
import { prisma } from '@/server/prisma';

export const canLockRoomProcedure = authedProcedure
  .input(z.object({ roomId: z.string() }))
  .use(async ({ input, ctx, next }) => {
    const userInRoom = await isUserInRoom({
      room: { id: input.roomId },
      user: ctx.session.user,
    });

    if (!userInRoom) throw new TRPCError({ code: 'FORBIDDEN' });

    const now = new Date();

    const userHasReservation = await prisma.roomBooking.count({
      where: {
        roomId: input.roomId,
        userId: ctx.session.user.id,
        state: 'ACCEPTED',
        bookFrom: {
          lte: now,
        },
        bookTo: {
          gte: now,
        },
      },
    });

    if (!userHasReservation && userInRoom !== 'ADMINISTRATOR')
      throw new TRPCError({ code: 'FORBIDDEN' });

    return next();
  });
