import { getUser } from '../routes/getUser';
import { getUsers } from '../routes/getUsers';
import { isUserAdminInCurrentScope } from '../routes/isUserAdminInCurrentScope';
import { updateUser } from '../routes/updateUser';
import { createTRPCRouter } from '../trpc';

export const userRouter = createTRPCRouter({
  get: getUser,
  list: getUsers,
  update: updateUser,
  isUserAdminInCurrentScope: isUserAdminInCurrentScope,
});
