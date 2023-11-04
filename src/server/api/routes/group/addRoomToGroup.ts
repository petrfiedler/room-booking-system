import { addRoomToGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';
import { GroupSchema } from 'prisma/generated/zod';

export const addRoomToGroup = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/add/room',
      protect: true,
    },
  })
  .input(addRoomToGroupSchema)
  .output(GroupSchema)
  .mutation(async ({ input, ctx }) => {
    const group = await ctx.prisma.group.update({
      where: {
        id: input.groupId,
      },
      data: {
        rooms: {
          connect: {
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
