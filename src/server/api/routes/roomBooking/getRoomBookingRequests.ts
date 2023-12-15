import { getRoomBookingsSchema } from '@/validation';
import {
  RoomBookingSchema,
  RoomBookingVisitorSchema,
  RoomSchema,
  UserSchema,
} from 'prisma/generated/zod';
import { z } from 'zod';
import { isUserInRoom } from '../../authentication/isUserInRoom';
import { TRPCError } from '@trpc/server';
import { publicProcedure } from '../../procedures/publicProcedure';

export const getRoomBookingRequests = publicProcedure
  .input(
    z.object({ roomId: z.string().optional(), userId: z.string().optional() })
  )
  .use(async ({ input, ctx, next }) => {
    if (!ctx.session && !input.roomId)
      throw new TRPCError({ code: 'FORBIDDEN' });

    if (ctx.session && input.userId === ctx.session.user.id) return next();

    if (!input.roomId) throw new TRPCError({ code: 'FORBIDDEN' });

    const room = await ctx.prisma.room.findUnique({
      where: {
        id: input.roomId,
      },
    });

    if (!room) throw new TRPCError({ code: 'NOT_FOUND' });

    if (room.isPublic) return next();

    if (!ctx.session?.user) throw new TRPCError({ code: 'FORBIDDEN' });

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
        room: RoomSchema,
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
        room: true,
        roomBookingVisitors: {
          include: {
            user: true,
          },
        },
      },
    });

    return roomBookings;
  });
