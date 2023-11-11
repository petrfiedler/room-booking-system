import { z } from 'zod';
import { getRoomsSchema } from '@/validation';
import {
  GroupSchema,
  RoomBookingSchema,
  RoomOnUserSchema,
  RoomSchema,
} from 'prisma/generated/zod';
import { publicProcedure } from '../../procedures/publicProcedure';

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
        bookings: z.array(RoomBookingSchema),
        users: z.array(RoomOnUserSchema),
      })
    )
  )
  .query(async ({ input, ctx }) => {
    if (ctx.session?.user.isAdministrator)
      return ctx.prisma.room.findMany({
        where: {
          id: {
            in: input.ids,
          },
          name: {
            search: input.name,
          },
          isPublic: input.isPublic,
          building: {
            id: input.building,
          },
        },
        include: {
          group: true,
          bookings: true,
          users: true,
        },
      });

    const rooms = await ctx.prisma.room.findMany({
      where: {
        id: {
          in: input.ids,
        },
        name: {
          search: input.name,
        },
        building: {
          id: input.building,
        },
        ...(input.isPublic === undefined
          ? {
              OR: [
                ctx.session?.user.id
                  ? {
                      isPublic: false,
                      users: {
                        some: {
                          userId: ctx.session.user.id,
                        },
                      },
                    }
                  : {},
                {
                  isPublic: true,
                },
              ],
            }
          : input.isPublic === true
          ? {
              isPublic: true,
            }
          : ctx.session?.user.id
          ? {
              isPublic: false,
              users: {
                some: {
                  userId: ctx.session?.user.id,
                },
              },
            }
          : {}),
      },
      include: {
        group: true,
        bookings: true,
        users: true,
      },
    });

    return rooms;
  });
