import { RoomOnGroupSchema } from 'prisma/generated/zod';
import { addRoomToGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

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
  .output(RoomOnGroupSchema)
  .mutation(async ({ input, ctx }) => {
    const roomOnGroup = await ctx.prisma.roomOnGroup.create({
      data: {
        roomId: input.roomId,
        groupId: input.groupId,
      },
    });

    return roomOnGroup;
  });
