import { resolveRoomBookingRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { RoomBookingState } from '@prisma/client';
import { roomAdminProcedure } from '../../procedures/roomAdminProcedure';
import { TRPCError } from '@trpc/server';

export const resolveRoomBookingRequest = roomAdminProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'PUT',
      path: '/room/book/{roomBookingId}/resolve',
      protect: true,
    },
  })
  .input(resolveRoomBookingRequestSchema)
  .output(RoomBookingSchema)
  .mutation(async ({ input, ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.findUnique({
      where: {
        id: input.roomBookingId,
      },
    });

    if (!roomBooking) throw new TRPCError({ code: 'NOT_FOUND' });

    if (roomBooking.state !== RoomBookingState.WAITING)
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'Room booking request was already resolved.',
      });

    return await ctx.prisma.roomBooking.update({
      where: {
        id: input.roomBookingId,
      },
      data: {
        state: input.accept
          ? RoomBookingState.ACCEPTED
          : RoomBookingState.DECLINED,
      },
    });
  });
