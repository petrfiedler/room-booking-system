import { resolveBookRoomRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { roomAdminProcedure } from '../../procedures/roomAdminProcedure';

export const resolveRoomBookingRequest = roomAdminProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/book/resolve',
      protect: true,
    },
  })
  .input(resolveBookRoomRequestSchema)
  .output(RoomBookingSchema)
  .query(async ({ input, ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.update({
      where: {
        id: input.id,
      },
      data: {
        isAccepted: input.accept,
      },
    });

    return roomBooking;
  });
