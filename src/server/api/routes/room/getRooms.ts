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
      method: 'GET',
      path: '/room',
      protect: true,
    },
  })
  .input(getRoomsSchema)
  .output(z.array(RoomSchema))
  .query(async ({ input, ctx }) => {
    const where = {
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

    if (!ctx.session && input.isPublic === false)
      throw new TRPCError({ code: 'UNAUTHORIZED' });

    if (!ctx.session) {
      const publicOnlyRooms = await ctx.prisma.room.findMany({
        where: {
          ...where,
          isPublic: true,
        },
      });

      return publicOnlyRooms;
    }

    const anyRooms = await ctx.prisma.room.findMany({
      where,
    });

    if (ctx.session?.user.isAdministrator) return anyRooms;

    const inferiorRooms = await getInferiorRooms({
      userId: ctx.session.user.id,
      groups: await ctx.prisma.group.findMany(),
    });

    return anyRooms.filter(
      (anyRoom) => anyRoom.isPublic || inferiorRooms.includes(anyRoom.id)
    );
  });
