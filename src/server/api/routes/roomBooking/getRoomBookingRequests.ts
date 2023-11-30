import { getRoomBookingsSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { z } from 'zod';
import { roomUserProcedureUserIdCanAny } from '../../procedures/roomUserProcedure';

export const getRoomBookingRequests = roomUserProcedureUserIdCanAny
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/room/booking',
      protect: true,
    },
  })
  .input(getRoomBookingsSchema)
  .output(z.array(RoomBookingSchema))
  .query(async ({ input, ctx }) => {
    const roomBookings = await ctx.prisma.roomBooking.findMany({
      where: {
        userId: input.userId,
        roomId: input.roomId,
        bookFrom: {
          gte: input.fromIsGte,
        },
        bookTo: {
          gte: input.toIsGte,
        },
      },
      orderBy: {
        bookFrom: 'asc',
      },
      take: input.take,
      skip: input.skip,
    });

    return roomBookings;
  });
