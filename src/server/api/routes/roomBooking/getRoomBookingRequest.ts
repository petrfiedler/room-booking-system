import { RoomBookingSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { getBookRoomRequestSchema } from '@/validation';
import { TRPCError } from '@trpc/server';

export const getRoomBookingRequest = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/booking/get',
      protect: true,
    },
  })
  .input(getBookRoomRequestSchema)
  .output(RoomBookingSchema)
  .query(async ({ input, ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.findFirst({
      where: {
        id: input.id,
        userId: ctx.session.user.id,
      },
    });

    if (!roomBooking) throw new TRPCError({ code: 'NOT_FOUND' });

    return roomBooking;
  });
