import { getUser } from '../routes/getUser';
import { getUsers } from '../routes/getUsers';
import { createTRPCRouter } from '../trpc';

export const userRouter = createTRPCRouter({
  get: getUser,
  list: getUsers,
});
