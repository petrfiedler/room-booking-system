import { isRoomUser } from '../middlewares/isRoomUser';
import { publicProcedure } from './publicProcedure';

export const roomUserProcedure = publicProcedure.use(isRoomUser);
