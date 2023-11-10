import { resolveBookRoomRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { RoomBookingAcceptState } from '@prisma/client';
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
  .mutation(async ({ input, ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.update({
      where: {
        id: input.id,
      },
      data: {
        state: input.accept
          ? RoomBookingAcceptState.ACCEPTED
          : RoomBookingAcceptState.DECLINED,
      },
    });

    return roomBooking;
  });
