import { getUser } from '../routes/getUser';
import { getUsers } from '../routes/getUsers';
import { myRoomBookings } from '../routes/roomBooking/myRoomBookings';
import { createTRPCRouter } from '../trpc';

export const userRouter = createTRPCRouter({
  get: getUser,
  list: getUsers,
  me: createTRPCRouter({
    room: createTRPCRouter({
      bookings: myRoomBookings,
    }),
  }),
});
