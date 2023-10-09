import { isAuthed } from '../middlewares/isAuthed';
import { publicProcedure } from './publicProcedure';

export const protectedProcedure = publicProcedure.use(isAuthed);
