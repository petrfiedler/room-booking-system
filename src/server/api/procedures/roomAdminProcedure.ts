import { isRoomAdmin } from '../middlewares/isRoomAdmin';
import { publicProcedure } from './publicProcedure';

export const roomAdminProcedure = publicProcedure.use(isRoomAdmin);
