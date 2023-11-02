import { RoomOnUserSchema } from 'prisma/generated/zod';
import { upsertRoomAdministratorSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const upsertRoomAdministrator = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/upsert/administrator',
      protect: true,
    },
  })
  .input(upsertRoomAdministratorSchema)
  .output(RoomOnUserSchema)
  .mutation(async ({ input, ctx }) => {
    const oldAdministrator = await ctx.prisma.roomOnUser.findFirst({
      where: {
        roomId: input.roomId,
        isAdministrator: true,
      },
    });

    if (oldAdministrator)
      await ctx.prisma.roomOnUser.update({
        where: {
          id: oldAdministrator.id,
        },
        data: {
          isAdministrator: false,
        },
      });

    const newAdministrator = await ctx.prisma.roomOnUser.upsert({
      where: {
        userId_roomId: {
          userId: input.userId,
          roomId: input.roomId,
        },
      },
      update: {
        isAdministrator: true,
      },
      create: {
        isAdministrator: true,
        userId: input.userId,
        roomId: input.roomId,
      },
    });

    return newAdministrator;
  });
