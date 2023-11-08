import { createBuilding } from '../routes/building/createBuilding';
import { deleteBuilding } from '../routes/building/deleteBuilding';
import { getBuilding } from '../routes/building/getBuilding';
import { getBuildings } from '../routes/building/getBuildings';
import { createTRPCRouter } from '../trpc';

export const buildingRouter = createTRPCRouter({
  get: getBuilding,
  list: getBuildings,
  create: createBuilding,
  delete: deleteBuilding,
});
