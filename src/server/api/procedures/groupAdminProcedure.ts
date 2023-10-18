import { isGroupAdmin } from '../middlewares/isGroupAdmin';
import { publicProcedure } from './publicProcedure';

export const groupAdminProcedure = publicProcedure.use(isGroupAdmin);
