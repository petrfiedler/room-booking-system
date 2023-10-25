import { resolveBookRoomRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { TRPCError } from '@trpc/server';
import { isUserAdminOfRoom } from '../../authentication/isUserAdminOfRoom';
import { RoomBookingAcceptState } from '@prisma/client';

export const resolveRoomBookingRequest = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/book/resolve',
      protect: true,
    },
  })
  .input(resolveBookRoomRequestSchema)
  .output(RoomBookingSchema)
  .query(async ({ input, ctx }) => {
    const hasPermissions = await isUserAdminOfRoom({
      room: { id: input.id },
      user: { id: ctx.session.user.id },
    });

    if (!hasPermissions)
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'User have to be in room',
      });

    const roomBooking = await ctx.prisma.roomBooking.update({
      where: {
        id: input.id,
      },
      data: {
        state: input.accept
          ? RoomBookingAcceptState.ACCEPTED
          : RoomBookingAcceptState.DECLINED,
      },
    });

    return roomBooking;
  });
