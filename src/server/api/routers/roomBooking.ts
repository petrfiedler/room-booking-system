import { createTRPCRouter } from '../trpc';
import { createRoomBookingRequest } from '../routes/roomBooking/createRoomBookingRequest';
import { resolveRoomBookingRequest } from '../routes/roomBooking/resolveRoomBookingRequest';
import { getRoomBookingRequest } from '../routes/roomBooking/getRoomBookingRequest';
import { getRoomBookingRequests } from '../routes/roomBooking/getRoomBookingRequests';

export const roomBookingRouter = createTRPCRouter({
  create: createRoomBookingRequest,
  resolve: resolveRoomBookingRequest,
  list: getRoomBookingRequests,
  get: getRoomBookingRequest,
});
