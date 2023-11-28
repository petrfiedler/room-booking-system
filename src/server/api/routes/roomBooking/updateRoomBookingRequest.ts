import { updateRoomBookingRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { canEditBookingRequestProcedure } from '../../procedures/canEditbookingRequestProcedure';

export const updateRoomBookingRequest = canEditBookingRequestProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'PUT',
      path: '/room/booking/{roomBookingId}',
      protect: true,
    },
  })
  .input(updateRoomBookingRequestSchema)
  .output(RoomBookingSchema)
  .mutation(async ({ input, ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.update({
      where: {
        id: input.roomBookingId,
      },
      data: {
        userId: input.userId ?? ctx.session.user.id,
        roomId: input.roomId,
        bookFrom: input.dateFrom,
        bookTo: input.dateTo,
      },
    });

    return roomBooking;
  });
