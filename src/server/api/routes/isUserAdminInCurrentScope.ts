import { isUserAdminInCurrentScopeSchema } from '@/validation';
import { z } from 'zod';
import { authedProcedure } from '../procedures/authedProcedure';
import { isUserInRoom } from '../authentication/isUserInRoom';

export const isUserAdminInCurrentScope = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/user/{userId}/isAdminInCurrentScope',
      protect: true,
    },
  })
  .input(isUserAdminInCurrentScopeSchema)
  .output(z.boolean())
  .query(async ({ input, ctx }) => {
    const isUserInRoomPermission = await isUserInRoom({
      room: { id: input.roomId },
      user: ctx.session.user,
    });

    return isUserInRoomPermission === 'ADMINISTRATOR';
  });
