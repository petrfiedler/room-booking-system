import { z } from 'zod';
import { procedure } from '../trpc';

export const testRoute = procedure.input(z.object({ name: z.string() })).query(({ input }) => {
  return `Hello ${input.name}` as const;
});
