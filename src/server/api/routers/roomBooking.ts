import { createTRPCRouter } from '../trpc';
import { createRoomBookingRequest } from '../routes/roomBooking/createRoomBookingRequest';
import { resolveRoomBookingRequest } from '../routes/roomBooking/resolveRoomBookingRequest';
import { updateRoomBookingRequest } from '../routes/roomBooking/updateRoomBookingRequest';
import { deleteRoomBookingRequest } from '../routes/roomBooking/deleteRoomBookingRequest';
import { getRoomBookingRequests } from '../routes/roomBooking/getRoomBookingRequests';

export const roomBookingRouter = createTRPCRouter({
  resolve: resolveRoomBookingRequest,
  update: updateRoomBookingRequest,
  list: getRoomBookingRequests,
  delete: deleteRoomBookingRequest,
  create: createRoomBookingRequest,
});
