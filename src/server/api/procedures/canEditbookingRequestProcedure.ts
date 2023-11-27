import { z } from 'zod';
import { authedProcedure } from './authedProcedure';
import { TRPCError } from '@trpc/server';
import { isUserAdminInRoom } from '../authentication/isUserAdminInRoom';

export const canEditBookingRequestProcedure = authedProcedure
  .input(z.object({ roomBookingId: z.string() }))
  .use(async ({ input, ctx, next }) => {
    const roomBooking = await ctx.prisma.roomBooking.findUnique({
      where: {
        id: input.roomBookingId,
      },
    });

    if (!roomBooking) throw new TRPCError({ code: 'NOT_FOUND' });

    const isRoomAdministrator = await isUserAdminInRoom({
      room: { id: roomBooking.roomId },
      user: ctx.session.user,
    });

    if (roomBooking.userId !== ctx.session.user.id && !isRoomAdministrator)
      throw new TRPCError({
        code: 'FORBIDDEN',
        message:
          'Delete room booking for another user can only room or group administrator.',
      });

    return next();
  });
