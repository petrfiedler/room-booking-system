import { RoomSchema } from 'prisma/generated/zod';
import { createRoomSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const createRoom = administratorProcedure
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
    const roomData = {
      name: input.name,
      isPublic: input.isPublic,
      building: {
        connect: {
          id: input.building,
        },
      },
      users: {
        create: {
          userId: ctx.session.user.id,
          isAdministrator: true,
        },
      },
      ...(input.group && {
        group: {
          connect: {
            id: input.group,
          },
        },
      }),
    };

    const room = await ctx.prisma.room.create({
      data: roomData,
    });

    return room;
  });
