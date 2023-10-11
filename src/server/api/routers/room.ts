import { getRoom } from '../routes/getRoom';
import { getRooms } from '../routes/getRooms';
import { createTRPCRouter } from '../trpc';

export const roomRouter = createTRPCRouter({
  getRoom: getRoom,
  getRoomss: getRooms,
});
