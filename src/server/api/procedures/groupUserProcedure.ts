import { isGroupUser } from '../middlewares/isGroupUser';
import { publicProcedure } from './publicProcedure';

export const groupUserProcedure = publicProcedure.use(isGroupUser);
