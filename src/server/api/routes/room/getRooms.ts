import { z } from 'zod';
import { getRoomsSchema } from '@/validation';
import { RoomSchema } from 'prisma/generated/zod';
import { publicProcedure } from '../../procedures/publicProcedure';

export const getRooms = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/rooms/list',
      protect: true,
    },
  })
  .input(getRoomsSchema)
  .output(z.array(RoomSchema))
  .query(async ({ input, ctx }) => {
    const rooms = await ctx.prisma.room.findMany({
      where: {
        id: {
          in: input.ids,
        },
        isPublic: true,
      },
    });

    const userRooms = ctx.session
      ? await ctx.prisma.roomOnUser.findMany({
          where: {
            roomId: {
              in: input.ids,
            },
            userId: ctx.session.user.id,
          },
          include: {
            room: true,
          },
        })
      : [];

    return [...rooms, ...userRooms.map((roomOnUser) => roomOnUser.room)];
  });
