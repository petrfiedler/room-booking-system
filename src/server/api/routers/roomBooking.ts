import { createTRPCRouter } from '../trpc';
import { createRoomBookingRequest } from '../routes/createRoomBookingRequest';
import { resolveRoomBookingRequest } from '../routes/resolveRoomBookingRequest';
import { getRoomBookingRequest } from '../routes/getBookRoomRequest';
import { getRoomBookingRequests } from '../routes/getRoomBookingRequests';

export const roomBookingRouter = createTRPCRouter({
  create: createRoomBookingRequest,
  resolve: resolveRoomBookingRequest,
  list: getRoomBookingRequests,
  get: getRoomBookingRequest,
});
