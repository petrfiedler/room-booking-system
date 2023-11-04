import { GroupSchema, RoomSchema } from 'prisma/generated/zod';
import { removeRoomFromGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';
import { z } from 'zod';

export const removeRoomFromGroup = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/remove/room',
      protect: true,
    },
  })
  .input(removeRoomFromGroupSchema)
  .output(
    GroupSchema.extend({
      rooms: z.array(RoomSchema),
    })
  )
  .mutation(async ({ input, ctx }) => {
    const group = await ctx.prisma.group.update({
      where: {
        id: input.groupId,
      },
      data: {
        rooms: {
          disconnect: {
            id: input.roomId,
          },
        },
      },
      include: {
        rooms: true,
      },
    });

    return group;
  });
