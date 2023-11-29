import { updateRoomBookingRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { canEditBookingRequestProcedure } from '../../procedures/canEditbookingRequestProcedure';
import { TRPCError } from '@trpc/server';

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
    const currentRoomBooking = await ctx.prisma.roomBooking.findUnique({
      where: {
        id: input.roomBookingId,
      },
    });

    if (!currentRoomBooking) throw new TRPCError({ code: 'NOT_FOUND' });

    if (input.dateFrom !== undefined && input.dateTo !== undefined)
      if (input.dateFrom.getTime() >= input.dateTo.getTime())
        throw new TRPCError({ code: 'BAD_REQUEST' });

    if (input.dateFrom !== undefined && input.dateTo === undefined)
      if (
        input.dateFrom.getTime() >= currentRoomBooking?.bookTo.getTime() ||
        input.dateFrom.getTime() <= Date.now()
      )
        throw new TRPCError({ code: 'BAD_REQUEST' });

    const roomBooking = await ctx.prisma.roomBooking.update({
      where: {
        id: input.roomBookingId,
      },
      data: {
        bookFrom: input.dateFrom,
        bookTo: input.dateTo,
      },
    });

    return roomBooking;
  });
