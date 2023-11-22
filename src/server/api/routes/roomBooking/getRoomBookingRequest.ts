import { RoomBookingSchema } from 'prisma/generated/zod';
import { getRoomBookingRequestSchema } from '@/validation';
import { TRPCError } from '@trpc/server';
import { roomUserProcedure } from '../../procedures/roomUserProcedure';

export const getRoomBookingRequest = roomUserProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/booking/get',
      protect: true,
    },
  })
  .input(getRoomBookingRequestSchema)
  .output(RoomBookingSchema)
  .query(async ({ input, ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.findFirst({
      where: {
        id: input.roomBookingId,
      },
    });

    if (!roomBooking) throw new TRPCError({ code: 'NOT_FOUND' });

    if (
      roomBooking.userId !== ctx.session.user.id &&
      !ctx.session.isAdministratorInRoom
    )
      throw new TRPCError({
        code: 'FORBIDDEN',
        message:
          'Get room booking of another user can only room or group administrator.',
      });

    return roomBooking;
  });
