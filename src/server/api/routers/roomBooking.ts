import { createTRPCRouter } from '../trpc';
import { createRoomBookingRequest } from '../routes/roomBooking/createRoomBookingRequest';
import { resolveRoomBookingRequest } from '../routes/roomBooking/resolveRoomBookingRequest';
import { updateRoomBookingRequest } from '../routes/roomBooking/updateRoomBookingRequest';
import { deleteRoomBookingRequest } from '../routes/roomBooking/deleteRoomBookingRequest';

export const roomBookingRouter = createTRPCRouter({
  resolve: resolveRoomBookingRequest,
  update: updateRoomBookingRequest,
  delete: deleteRoomBookingRequest,
  create: createRoomBookingRequest,
});
