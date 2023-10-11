import { createTRPCRouter } from '@/server/api/trpc';
import { userRouter } from './routers/user';
import { roomRouter } from './routers/room';
import { groupRouter } from './routers/group';

export const appRouter = createTRPCRouter({
  user: userRouter,
  room: roomRouter,
  group: groupRouter,
});

export type AppRouter = typeof appRouter;
