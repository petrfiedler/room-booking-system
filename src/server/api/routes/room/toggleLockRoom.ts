import { RoomSchema } from 'prisma/generated/zod';
import { updateRoomSchema } from '@/validation';
import { prismaTrpcErrorMapper } from '@/server/error';
import { canLockRoomProcedure } from '../../procedures/canLockRoomProcedure';
import { TRPCError } from '@trpc/server';

export const toggleLockRoom = canLockRoomProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/{roomId}/togglelock',
      protect: true,
    },
  })
  .input(updateRoomSchema)
  .output(RoomSchema)
  .mutation(async ({ input, ctx }) => {
    const currentRoom = await ctx.prisma.room.findUnique({
      where: {
        id: input.roomId,
      },
    });

    if (!currentRoom) throw new TRPCError({ code: 'NOT_FOUND' });

    const room = await ctx.prisma.room
      .update({
        where: {
          id: input.roomId,
        },
        data: {
          isLocked: !currentRoom.isLocked,
        },
      })
      .catch(prismaTrpcErrorMapper);

    return room;
  });
