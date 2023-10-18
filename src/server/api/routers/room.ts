import { getRoom } from '../routes/getRoom';
import { getRooms } from '../routes/getRooms';
import { createTRPCRouter } from '../trpc';
import { roomBookingRouter } from './roomBooking';

export const roomRouter = createTRPCRouter({
  get: getRoom,
  list: getRooms,
  booking: roomBookingRouter,
});
