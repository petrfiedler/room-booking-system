import { RoomBookingSchema } from 'prisma/generated/zod';
import { roomUserProcedure } from '../../procedures/roomUserProcedure';
import { z } from 'zod';
import { getRoomBookingsSchema } from '@/validation';

export const getRoomBookingRequests = roomUserProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/booking/list',
      protect: true,
    },
  })
  .input(getRoomBookingsSchema)
  .output(z.array(RoomBookingSchema))
  .query(async ({ input, ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.findMany({
      where: {
        userId: {
          in: input.userIds,
        },
        roomId: {
          in: input.roomIds,
        },
        bookFrom: {
          gte: input.dateFrom,
        },
        bookTo: {
          lte: input.dateTo,
        },
      },
    });

    return roomBooking;
  });
