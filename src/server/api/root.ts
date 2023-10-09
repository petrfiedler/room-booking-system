import { createTRPCRouter } from '@/server/api/trpc';
import { testRoute } from './routes/test';

export const appRouter = createTRPCRouter({
  test: testRoute,
});

export type AppRouter = typeof appRouter;
