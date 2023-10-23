import { createBookRoomRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { TRPCError } from '@trpc/server';
import { roomUserProcedure } from '../../procedures/roomUserProcedure';

export const createRoomBookingRequest = roomUserProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/booking/request',
      protect: true,
    },
  })
  .input(createBookRoomRequestSchema)
  .output(RoomBookingSchema)
  .query(async ({ input, ctx }) => {
    const roomOnUser = await ctx.prisma.roomOnUser.findFirst({
      where: {
        user: {
          id: ctx.session.user.id,
        },
      },
    });

    if (input.userId && !roomOnUser?.isAdministrator)
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message:
          'You can use userId only if you are logged in as administrator',
      });

    const roomBooking = await ctx.prisma.roomBooking.create({
      data: {
        userId:
          roomOnUser?.isAdministrator && input.userId
            ? input.userId
            : ctx.session.user.id,
        roomId: input.id,
        bookFrom: input.dateFrom,
        bookTo: input.dateTo,
        isAccepted: roomOnUser?.isAdministrator ? true : false,
      },
    });

    return roomBooking;
  });
