import { getRoomBookingsSchema } from '@/validation';
import {
  RoomBookingSchema,
  RoomBookingVisitorSchema,
  UserSchema,
} from 'prisma/generated/zod';
import { z } from 'zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { isUserInRoom } from '../../authentication/isUserInRoom';
import { TRPCError } from '@trpc/server';

export const getRoomBookingRequests = authedProcedure
  .input(
    z.object({ roomId: z.string().optional(), userId: z.string().optional() })
  )
  .use(async ({ input, ctx, next }) => {
    if (input.userId === ctx.session.user.id) return next();

    if (!input.roomId) throw new TRPCError({ code: 'FORBIDDEN' });

    const userInRoom = await isUserInRoom({
      room: { id: input.roomId },
      user: ctx.session.user,
    });

    if (!userInRoom) throw new TRPCError({ code: 'FORBIDDEN' });

    return next();
  })
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/room/booking',
      protect: true,
    },
  })
  .input(getRoomBookingsSchema)
  .output(
    z.array(
      RoomBookingSchema.extend({
        roomBookingVisitors: z.array(
          RoomBookingVisitorSchema.extend({
            user: UserSchema,
          })
        ),
      })
    )
  )
  .query(async ({ input, ctx }) => {
    const roomBookings = await ctx.prisma.roomBooking.findMany({
      where: {
        userId: input.userId,
        roomId: input.roomId,
        bookFrom: {
          gte: input.fromIsGte,
        },
        bookTo: {
          gte: input.toIsGte,
        },
      },
      orderBy: {
        bookFrom: 'asc',
      },
      take: input.take,
      skip: input.skip,
      include: {
        roomBookingVisitors: {
          include: {
            user: true,
          },
        },
      },
    });

    return roomBookings;
  });
