import { RoomBookingSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { z } from 'zod';

export const myRoomBookings = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/room/booking/my',
      protect: true,
    },
  })
  .input(z.void())
  .output(z.array(RoomBookingSchema))
  .query(async ({ ctx }) => {
    const myRoomBookings = await ctx.prisma.roomBooking.findMany({
      where: {
        userId: ctx.session.user.id,
      },
    });

    return myRoomBookings;
  });
