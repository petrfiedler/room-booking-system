import { getGroup } from '../routes/getGroup';
import { getGroups } from '../routes/getGroups';
import { createTRPCRouter } from '../trpc';

export const groupRouter = createTRPCRouter({
  getGroup: getGroup,
  getGroups: getGroups,
});
