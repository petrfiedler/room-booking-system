import { createRoomBookingRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { TRPCError } from '@trpc/server';
import { RoomBookingState } from '@prisma/client';
import { z } from 'zod';
import { isUserInRoom } from '../../authentication/isUserInRoom';
import { authedProcedure } from '../../procedures/authedProcedure';

export const createRoomBookingRequest = authedProcedure
  .input(z.object({ roomId: z.string(), userId: z.string() }))
  .use(async ({ input, ctx, next }) => {
    const userInRoom = await isUserInRoom({
      room: { id: input.roomId },
      user: ctx.session.user,
    });

    if (!userInRoom) throw new TRPCError({ code: 'FORBIDDEN' });

    if (input.userId !== ctx.session.user.id && userInRoom !== 'ADMINISTRATOR')
      throw new TRPCError({ code: 'FORBIDDEN' });

    return next();
  })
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
          AND: [
            {
              bookFrom: {
                lt: input.dateTo,
              },
              bookTo: {
                gt: input.dateFrom,
              },
            },
          ],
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
