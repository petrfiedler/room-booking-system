import { getRoomBookingRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { TRPCError } from '@trpc/server';
import { isUserInRoom } from '../../authentication/isUserInRoom';
import { authedProcedure } from '../../procedures/authedProcedure';

export const getRoomBookingRequest = authedProcedure
  .input(getRoomBookingRequestSchema)
  .use(async ({ input, ctx, next }) => {
    const roomBooking = await ctx.prisma.roomBooking.findUnique({
      where: {
        id: input.roomBookingId,
      },
    });

    if (!roomBooking) throw new TRPCError({ code: 'NOT_FOUND' });

    const userInRoom = await isUserInRoom({
      room: { id: roomBooking.roomId },
      user: ctx.session.user,
    });

    if (!userInRoom) throw new TRPCError({ code: 'FORBIDDEN' });

    return next();
  })
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/room/booking/{roomBookingId}',
      protect: true,
    },
  })
  .output(RoomBookingSchema)
  .query(async ({ input, ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.findUnique({
      where: {
        id: input.roomBookingId,
      },
    });

    if (!roomBooking) throw new TRPCError({ code: 'NOT_FOUND' });

    return roomBooking;
  });
