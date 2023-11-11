import { RoomSchema } from 'prisma/generated/zod';
import { updateRoomSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';
import { TRPCError } from '@trpc/server';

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
    if (
      (await ctx.prisma.room.count({
        where: {
          id: input.id,
        },
      })) === 0
    )
      throw new TRPCError({ code: 'NOT_FOUND' });

    const room = await ctx.prisma.room.update({
      where: {
        id: input.id,
      },
      data: {
        name: input.name,
        isPublic: input.isPublic,
        ...(input.building
          ? {
              building: {
                connect: {
                  id: input.building,
                },
              },
            }
          : {}),
        ...(input.group
          ? {
              group: {
                connect: {
                  id: input.group,
                },
              },
            }
          : {}),
      },
    });

    return room;
  });
