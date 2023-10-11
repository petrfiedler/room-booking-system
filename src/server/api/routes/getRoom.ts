import { TRPCError } from '@trpc/server';
import { procedure } from '../trpc';
import { getRoomSchema } from '@/validation';

export const getRoom = procedure.input(getRoomSchema).query(async ({ input, ctx }) => {
  const room = await ctx.db.user.findUnique({
    where: {
      id: input.id,
    },
  });

  if (!room) throw new TRPCError({ code: 'NOT_FOUND', message: 'Room not found.' });

  return room;
});
