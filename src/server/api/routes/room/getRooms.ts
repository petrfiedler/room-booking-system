import { z } from 'zod';
import { getRoomsSchema } from '@/validation';
import {
  GroupSchema,
  RoomBookingSchema,
  RoomOnUserSchema,
  RoomSchema,
  UserSchema,
} from 'prisma/generated/zod';
import { publicProcedure } from '../../procedures/publicProcedure';
import { Prisma } from '@prisma/client';
import { getInferiorRooms } from '@/server/utils/getInferiorRooms';
import { TRPCError } from '@trpc/server';

export const getRooms = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/list',
      protect: true,
    },
  })
  .input(getRoomsSchema)
  .output(
    z.array(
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
  )
  .query(async ({ input, ctx }) => {
    const where = {
      id: {
        in: input.ids?.in,
        notIn: input.ids?.notIn,
      },
      name: {
        search: input.name,
      },
      isPublic: input.isPublic,
      building: {
        id: input.building,
      },
      bookings: {
        every: {
          bookFrom: {
            gte: input.isFreeFromDate,
          },
          bookTo: {
            lte: input.isFreeToDate,
          },
          // state: RoomBookingState.WAITING,
        },
      },
    } satisfies Prisma.RoomWhereInput;

    const include = {
      group: true,
      users: true,
      bookings: {
        include: {
          user: true,
        },
      },
    } satisfies Prisma.RoomInclude;

    if (!ctx.session && input.isPublic === false)
      throw new TRPCError({ code: 'UNAUTHORIZED' });

    if (!ctx.session) {
      const publicOnlyRooms = await ctx.prisma.room.findMany({
        where: {
          ...where,
          isPublic: true,
        },
        include,
      });

      return publicOnlyRooms;
    }

    const anyRooms = await ctx.prisma.room.findMany({
      where,
      include,
    });

    if (ctx.session?.user.isAdministrator) return anyRooms;

    const inferiorRooms = await getInferiorRooms({
      userId: ctx.session.user.id,
      groups: await ctx.prisma.group.findMany(),
    });

    return anyRooms.filter((anyRoom) => inferiorRooms.includes(anyRoom.id));
  });
