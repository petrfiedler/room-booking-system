import { procedure } from '../trpc';
import { getRoomsSchema } from '@/validation';

export const getRooms = procedure.input(getRoomsSchema).query(async ({ input, ctx }) => {
  const rooms = await ctx.db.user.findMany({
    where: {
      id: {
        in: input.ids,
      },
    },
  });

  return rooms;
});
