import { RoomBookingSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { z } from 'zod';

export const getRoomBookingRequests = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/booking/list',
      protect: true,
    },
  })
  .output(z.array(RoomBookingSchema))
  .query(async ({ ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.findMany({
      where: {
        user: {
          id: ctx.session.user.id,
        },
      },
    });

    return roomBooking;
  });
