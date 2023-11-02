import { isAdministrator } from '../middlewares/isAdministrator';
import { publicProcedure } from './publicProcedure';

export const administratorProcedure = publicProcedure.use(isAdministrator);
