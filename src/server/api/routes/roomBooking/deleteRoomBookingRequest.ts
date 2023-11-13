import { deleteBookRoomRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { roomUserProcedure } from '../../procedures/roomUserProcedure';
import { TRPCError } from '@trpc/server';

export const deleteRoomBookingRequest = roomUserProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/booking/delete',
      protect: true,
    },
  })
  .input(deleteBookRoomRequestSchema)
  .output(RoomBookingSchema)
  .mutation(async ({ input, ctx }) => {
    const roomBooking = await ctx.prisma.roomBooking.findUnique({
      where: {
        id: input.id,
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
          'Delete room booking for another user can only room or group administrator.',
      });

    return await ctx.prisma.roomBooking.delete({
      where: {
        id: input.id,
      },
    });
  });
