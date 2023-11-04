import { TRPCError } from '@trpc/server';
import { getRoomSchema } from '@/validation';
import { GroupSchema, RoomSchema } from 'prisma/generated/zod';
import { publicProcedure } from '../../procedures/publicProcedure';
import { z } from 'zod';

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
    })
  )
  .query(async ({ input, ctx }) => {
    const room = await ctx.prisma.room.findFirst({
      where: {
        id: input.id,
        ...(ctx.session?.user.isAdministrator
          ? {}
          : {
              users: {
                some: {
                  userId: ctx.session?.user.id,
                },
              },
            }),
      },
      include: {
        group: true,
      },
    });

    if (!room)
      throw new TRPCError({ code: 'NOT_FOUND', message: 'Room not found.' });

    return room;
  });
