import { isAdministrator } from '../middlewares/isAdministrator';
import { publicProcedure } from './publicProcedure';

export const authedProcedure = publicProcedure.use(isAdministrator);
