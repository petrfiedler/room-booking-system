import { z } from 'zod';
import { getRoomsSchema } from '@/validation';
import { RoomSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';

export const getRooms = authedProcedure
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
    const users = await ctx.prisma.room.findMany({
      where: {
        id: {
          in: input.ids,
        },
      },
    });

    return users;
  });
