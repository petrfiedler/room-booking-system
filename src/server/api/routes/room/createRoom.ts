import { RoomSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { createRoomSchema } from '@/validation';

export const createRoom = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/create',
      protect: true,
    },
  })
  .input(createRoomSchema)
  .output(RoomSchema)
  .mutation(async ({ input, ctx }) => {
    const room = await ctx.prisma.room.create({
      data: {
        name: input.name,
        isPublic: input.isPublic,
        users: {
          create: {
            userId: ctx.session.user.id,
            isAdministrator: true,
          },
        },
      },
    });

    return room;
  });
