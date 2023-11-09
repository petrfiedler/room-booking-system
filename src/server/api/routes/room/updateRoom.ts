import { RoomSchema } from 'prisma/generated/zod';
import { updateRoomSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const updateRoom = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/update',
      protect: true,
    },
  })
  .input(updateRoomSchema)
  .output(RoomSchema)
  .mutation(async ({ input, ctx }) => {
    const room = await ctx.prisma.room.update({
      where: {
        id: input.id,
      },
      data: {
        name: input.name,
        isPublic: input.isPublic,
        building: {
          connect: {
            id: input.building,
          },
        },
        group: {
          connect: {
            id: input.group,
          },
        },
      },
    });

    return room;
  });
