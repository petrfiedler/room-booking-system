import { createBookRoomRequestSchema } from '@/validation';
import { RoomBookingSchema } from 'prisma/generated/zod';
import { TRPCError } from '@trpc/server';
import { authedProcedure } from '../../procedures/authedProcedure';
import { isUserInRoom } from '../../authentication/isUserInRoom';
import { isUserAdminOfRoom } from '../../authentication/isUserAdminOfRoom';

export const createRoomBookingRequest = authedProcedure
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
    const hasPermissions = await isUserInRoom({
      room: { id: input.id },
      user: { id: input.userId ?? ctx.session.user.id },
    });

    if (!hasPermissions)
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'User have to be in room',
      });

    const isAdmin = await isUserAdminOfRoom({
      room: { id: input.id },
      user: { id: input.userId ?? ctx.session.user.id },
    });

    if (input.userId && !isAdmin)
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message:
          'You can use userId only if you are logged in as administrator',
      });

    const roomBooking = await ctx.prisma.roomBooking.create({
      data: {
        userId: input.userId ?? ctx.session.user.id,
        roomId: input.id,
        bookFrom: input.dateFrom,
        bookTo: input.dateTo,
      },
    });

    return roomBooking;
  });
