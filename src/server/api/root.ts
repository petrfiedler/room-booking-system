import { createTRPCRouter } from '@/server/api/trpc';
import { userRouter } from './routers/user';
import { roomRouter } from './routers/room';
import { groupRouter } from './routers/group';
import { buildingRouter } from './routers/building';
import { roomBookingRouter } from './routers/roomBooking';

export const appRouter = createTRPCRouter({
  building: buildingRouter,
  user: userRouter,
  room: roomRouter,
  group: groupRouter,
  roomBooking: roomBookingRouter,
});

export type AppRouter = typeof appRouter;
