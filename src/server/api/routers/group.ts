import { addChildGroupToGroup } from '../routes/group/addChildGroupToGroup';
import { addRoomToGroup } from '../routes/group/addRoomToGroup';
import { addUserToGroup } from '../routes/group/addUserToGroup';
import { createGroup } from '../routes/group/createGroup';
import { deleteGroup } from '../routes/group/deleteGroup';
import { getGroup } from '../routes/group/getGroup';
import { getGroups } from '../routes/group/getGroups';
import { removeChildGroupFromGroup } from '../routes/group/removeChildGroupFromGroup';
import { removeGroupAdministrator } from '../routes/group/removeGroupAdministrator';
import { removeRoomFromGroup } from '../routes/group/removeRoomFromGroup';
import { removeUserFromGroup } from '../routes/group/removeUserFromGroup';
import { updateGroup } from '../routes/group/updateGroup';
import { upsertGroupAdministrator } from '../routes/group/upsertGroupAdministrator';
import { createTRPCRouter } from '../trpc';

export const groupRouter = createTRPCRouter({
  get: getGroup,
  list: getGroups,
  create: createGroup,
  delete: deleteGroup,
  update: updateGroup,
  user: createTRPCRouter({
    add: addUserToGroup,
    remove: removeUserFromGroup,
  }),
  room: createTRPCRouter({
    add: addRoomToGroup,
    remove: removeRoomFromGroup,
  }),
  children: createTRPCRouter({
    add: addChildGroupToGroup,
    remove: removeChildGroupFromGroup,
  }),
  administrator: createTRPCRouter({
    upsert: upsertGroupAdministrator,
    remove: removeGroupAdministrator,
  }),
});
