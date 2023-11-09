import { addUserToRoom } from '../routes/room/addUserToRoom';
import { createRoom } from '../routes/room/createRoom';
import { deleteRoom } from '../routes/room/deleteRoom';
import { getRoom } from '../routes/room/getRoom';
import { getRooms } from '../routes/room/getRooms';
import { removeRoomAdministrator } from '../routes/room/removeRoomAdministrator';
import { removeUserFromRoom } from '../routes/room/removeUserFromRoom';
import { updateRoom } from '../routes/room/updateRoom';
import { upsertRoomAdministrator } from '../routes/room/upsertRoomAdministrator';
import { createTRPCRouter } from '../trpc';
import { roomBookingRouter } from './roomBooking';

export const roomRouter = createTRPCRouter({
  get: getRoom,
  list: getRooms,
  create: createRoom,
  delete: deleteRoom,
  update: updateRoom,
  booking: roomBookingRouter,
  user: createTRPCRouter({
    add: addUserToRoom,
    remove: removeUserFromRoom,
  }),
  administrator: createTRPCRouter({
    upsert: upsertRoomAdministrator,
    remove: removeRoomAdministrator,
  }),
});
