import { createRoom } from '../routes/room/createRoom';
import { deleteRoom } from '../routes/room/deleteRoom';
import { getRoom } from '../routes/room/getRoom';
import { getRooms } from '../routes/room/getRooms';
import { hasAccessToRoom } from '../routes/room/hasAccessToRoom';
import { toggleLockRoom } from '../routes/room/toggleLockRoom';
import { updateRoom } from '../routes/room/updateRoom';
import { createTRPCRouter } from '../trpc';
import { roomBookingRouter } from './roomBooking';

export const roomRouter = createTRPCRouter({
  get: getRoom,
  list: getRooms,
  create: createRoom,
  delete: deleteRoom,
  update: updateRoom,
  booking: roomBookingRouter,
  toggleLock: toggleLockRoom,
  access: hasAccessToRoom,
});
