import { resolveRoomBookingRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { RoomBookingState } from '@prisma/client';
import { TRPCError } from '@trpc/server';
import { canResolveRoomBookingRequest } from '../../procedures/canResolveRoomBookingRequest';

export const resolveRoomBookingRequest = canResolveRoomBookingRequest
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

    if (input.accept)
      await ctx.prisma.roomBooking.updateMany({
        where: {
          roomId: roomBooking.roomId,
          id: {
            not: input.roomBookingId,
          },
          NOT: {
            OR: [
              {
                bookFrom: {
                  gte: roomBooking.bookTo,
                },
                bookTo: {
                  lte: roomBooking.bookFrom,
                },
              },
            ],
          },
        },
        data: {
          state: RoomBookingState.DECLINED,
        },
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
