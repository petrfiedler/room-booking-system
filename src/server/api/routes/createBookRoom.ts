import { createBookRoomRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../procedures/authedProcedure';

export const createBookRoomRequest = authedProcedure
  .meta({ openapi: { enabled: true, method: 'POST', path: '/room/book/request', protect: true } })
  .input(createBookRoomRequestSchema)
  .output(RoomBookingSchema)
  .query(async ({ input, ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.create({
      data: {
        userId: ctx.session.user.id,
        roomId: input.id,
        bookFrom: input.dateFrom,
        bookTo: input.dateTo,
      },
    });

    return roomBooking;
  });
