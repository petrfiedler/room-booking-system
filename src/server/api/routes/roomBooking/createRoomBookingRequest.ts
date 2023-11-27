import { createRoomBookingRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { roomUserProcedure } from '../../procedures/roomUserProcedure';

export const createRoomBookingRequest = roomUserProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/booking/request',
      protect: true,
    },
  })
  .input(createRoomBookingRequestSchema)
  .output(RoomBookingSchema)
  .mutation(async ({ input, ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.create({
      data: {
        userId: input.userId ?? ctx.session.user.id,
        roomId: input.roomId,
        bookFrom: input.dateFrom,
        bookTo: input.dateTo,
      },
    });

    return roomBooking;
  });
