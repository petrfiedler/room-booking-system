import { createRoomBookingRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { roomUserProcedureUserIdCanOnlyAdministrator } from '../../procedures/roomUserProcedure';
import { TRPCError } from '@trpc/server';
import { RoomBookingState } from '@prisma/client';

export const createRoomBookingRequest =
  roomUserProcedureUserIdCanOnlyAdministrator
    .meta({
      openapi: {
        enabled: true,
        method: 'POST',
        path: '/room/booking',
        protect: true,
      },
    })
    .input(createRoomBookingRequestSchema)
    .output(RoomBookingSchema)
    .mutation(async ({ input, ctx }) => {
      if (input.dateFrom.getTime() >= input.dateTo.getTime())
        throw new TRPCError({ code: 'BAD_REQUEST' });
      if (input.dateFrom.getTime() <= Date.now())
        throw new TRPCError({ code: 'BAD_REQUEST' });

      const isSomeRoomBookingInOverlapingTimeAlreadyResolved =
        await ctx.prisma.roomBooking.count({
          where: {
            roomId: input.roomId,
            state: RoomBookingState.ACCEPTED,
            NOT: {
              OR: [
                {
                  bookFrom: {
                    gte: input.dateTo,
                  },
                  bookTo: {
                    lte: input.dateFrom,
                  },
                },
              ],
            },
          },
        });

      if (isSomeRoomBookingInOverlapingTimeAlreadyResolved > 0)
        throw new TRPCError({ code: 'BAD_REQUEST' });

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
