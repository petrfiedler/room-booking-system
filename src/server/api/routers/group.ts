import { addRoomToGroup } from '../routes/group/addRoomToGroup';
import { addUserToGroup } from '../routes/group/addUserToGroup';
import { createGroup } from '../routes/group/createGroup';
import { deleteGroup } from '../routes/group/deleteGroup';
import { getGroup } from '../routes/group/getGroup';
import { getGroups } from '../routes/group/getGroups';
import { createTRPCRouter } from '../trpc';

export const groupRouter = createTRPCRouter({
  get: getGroup,
  list: getGroups,
  create: createGroup,
  delete: deleteGroup,
  addUser: addUserToGroup,
  addRoom: addRoomToGroup,
});
