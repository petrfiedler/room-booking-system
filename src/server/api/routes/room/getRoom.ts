import { TRPCError } from '@trpc/server';
import { getRoomSchema } from '@/validation';
import {
  GroupSchema,
  RoomBookingSchema,
  RoomOnUserSchema,
  RoomSchema,
  UserSchema,
} from 'prisma/generated/zod';
import { publicProcedure } from '../../procedures/publicProcedure';
import { z } from 'zod';
import { getInferiorRooms } from '@/server/utils/getInferiorRooms';

export const getRoom = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/get',
      protect: true,
    },
  })
  .input(getRoomSchema)
  .output(
    RoomSchema.extend({
      group: z.union([GroupSchema, z.null()]),
      bookings: z.array(
        RoomBookingSchema.extend({
          user: UserSchema,
        })
      ),
      users: z.array(RoomOnUserSchema),
    })
  )
  .query(async ({ input, ctx }) => {
    const room = await ctx.prisma.room.findFirst({
      where: {
        id: input.roomId,
      },
      include: {
        group: true,
        users: true,
        bookings: {
          skip: input?.booking?.skip,
          take: input?.booking?.take,
          where: {
            ...(input?.booking?.from
              ? {
                  bookFrom: {
                    gte: input.booking.from,
                  },
                }
              : {}),
            ...(input?.booking?.to
              ? {
                  bookTo: {
                    lte: input?.booking?.to,
                  },
                }
              : {}),
          },
          ...(input?.booking?.orderBy
            ? {
                orderBy: {
                  ...(input.booking.orderBy === 'from'
                    ? {
                        bookFrom: input.booking.orderMethod ?? 'desc',
                      }
                    : {
                        bookTo: input.booking?.orderMethod ?? 'desc',
                      }),
                },
              }
            : {}),
          include: {
            user: true,
          },
        },
      },
    });

    if (!room) throw new TRPCError({ code: 'NOT_FOUND' });

    if (room.isPublic === true) return room;

    if (!ctx.session) throw new TRPCError({ code: 'FORBIDDEN' });

    if (ctx.session.user.isAdministrator) return room;

    const inferiorRooms = await getInferiorRooms({
      userId: ctx.session.user.id,
      groups: await ctx.prisma.group.findMany(),
    });

    if (!inferiorRooms.includes(room.id))
      throw new TRPCError({ code: 'FORBIDDEN' });

    return room;
  });
