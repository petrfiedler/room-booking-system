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
        id: {
          in: input.ids?.in,
          notIn: input.ids?.notIn,
        },
        userId: {
          in: input.userIds?.in,
          notIn: input.userIds?.notIn,
        },
        roomId: {
          in: input.roomIds?.in,
          notIn: input.roomIds?.notIn,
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
