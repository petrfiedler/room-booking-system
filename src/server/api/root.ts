import { createTRPCRouter } from '@/server/api/trpc';
import { userRouter } from './routers/user';
import { roomRouter } from './routers/room';
import { groupRouter } from './routers/group';
import { buildingRouter } from './routers/building';
import { roomBookingRouter } from './routers/roomBooking';

import { z } from 'zod';
import { publicProcedure } from './procedures/publicProcedure';

export const test = publicProcedure
  .input(z.object({ obj: z.object({ string: z.string(), x: z.number() }) }))
  .input(z.object({ obj: z.object({ string: z.string(), a: z.number() }) }))
  .use(({ input, next }) => {
    console.log('input', input);
    return next();
  })
  .input(z.object({ obj: z.object({ string: z.string(), b: z.number() }) }))
  .query(({ input }) => input);

export const appRouter = createTRPCRouter({
  building: buildingRouter,
  user: userRouter,
  room: roomRouter,
  group: groupRouter,
  roomBooking: roomBookingRouter,
});

export type AppRouter = typeof appRouter;
