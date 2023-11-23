import { createTRPCRouter } from '../trpc';
import { createRoomBookingRequest } from '../routes/roomBooking/createRoomBookingRequest';
import { resolveRoomBookingRequest } from '../routes/roomBooking/resolveRoomBookingRequest';
import { getRoomBookingRequest } from '../routes/roomBooking/getRoomBookingRequest';
import { getRoomBookingRequests } from '../routes/roomBooking/getRoomBookingRequests';
import { updateRoomBookingRequest } from '../routes/roomBooking/updateRoomBookingRequest';
import { deleteRoomBookingRequest } from '../routes/roomBooking/deleteRoomBookingRequest';

export const roomBookingRouter = createTRPCRouter({
  resolve: resolveRoomBookingRequest,
  list: getRoomBookingRequests,
  get: getRoomBookingRequest,
  update: updateRoomBookingRequest,
  delete: deleteRoomBookingRequest,
  create: createRoomBookingRequest,
});
