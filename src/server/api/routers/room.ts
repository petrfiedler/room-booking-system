import { addUserToRoom } from '../routes/room/addUserToRoom';
import { createRoom } from '../routes/room/createRoom';
import { deleteRoom } from '../routes/room/deleteRoom';
import { getRoom } from '../routes/room/getRoom';
import { getRooms } from '../routes/room/getRooms';
import { createTRPCRouter } from '../trpc';
import { roomBookingRouter } from './roomBooking';

export const roomRouter = createTRPCRouter({
  get: getRoom,
  list: getRooms,
  booking: roomBookingRouter,
  create: createRoom,
  delete: deleteRoom,
  addUser: addUserToRoom,
});
