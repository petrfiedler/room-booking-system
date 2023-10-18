import { bookRoomSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../procedures/authedProcedure';

export const bookRoom = authedProcedure
  .meta({ openapi: { enabled: true, method: 'POST', path: '/room/book', protect: true } })
  .input(bookRoomSchema)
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
