import { TRPCError } from '@trpc/server';
import { getRoomSchema } from '@/validation';
import { RoomSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';

export const getRoom = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/get',
      protect: true,
    },
  })
  .input(getRoomSchema)
  .output(RoomSchema)
  .query(async ({ input, ctx }) => {
    const group = await ctx.prisma.room.findUnique({
      where: {
        id: input.id,
      },
    });

    if (!group)
      throw new TRPCError({ code: 'NOT_FOUND', message: 'Group not found.' });

    return group;
  });
