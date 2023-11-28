import { TRPCError } from '@trpc/server';
import { getRoomSchema } from '@/validation';
import {
  GroupSchema,
  RoomOnUserSchema,
  RoomSchema,
} from 'prisma/generated/zod';
import { publicProcedure } from '../../procedures/publicProcedure';
import { z } from 'zod';
import { getInferiorRooms } from '@/server/utils/getInferiorRooms';

export const getRoom = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/room/{roomId}',
      protect: true,
    },
  })
  .input(getRoomSchema)
  .output(
    RoomSchema.extend({
      group: z.union([GroupSchema, z.null()]),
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
      },
    });

    if (!room) throw new TRPCError({ code: 'NOT_FOUND' });

    if (room.isPublic === true) return room;

    if (!ctx.session) throw new TRPCError({ code: 'UNAUTHORIZED' });

    if (ctx.session.user.isAdministrator) return room;

    const inferiorRooms = await getInferiorRooms({
      userId: ctx.session.user.id,
      groups: await ctx.prisma.group.findMany(),
    });

    if (!inferiorRooms.includes(room.id))
      throw new TRPCError({ code: 'FORBIDDEN' });

    return room;
  });
