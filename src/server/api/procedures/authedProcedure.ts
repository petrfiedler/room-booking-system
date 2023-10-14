import { isAuthed } from '../middlewares/isAuthed';
import { publicProcedure } from './publicProcedure';

export const authedProcedure = publicProcedure.use(isAuthed);
