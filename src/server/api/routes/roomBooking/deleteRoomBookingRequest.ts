import { deleteRoomBookingRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { canEditBookingRequestProcedure } from '../../procedures/canEditbookingRequestProcedure';

export const deleteRoomBookingRequest = canEditBookingRequestProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/booking/delete',
      protect: true,
    },
  })
  .input(deleteRoomBookingRequestSchema)
  .output(RoomBookingSchema)
  .mutation(async ({ input, ctx }) => {
    return await ctx.prisma.roomBooking.delete({
      where: {
        id: input.roomBookingId,
      },
    });
  });
