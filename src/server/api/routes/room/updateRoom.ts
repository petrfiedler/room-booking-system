import { RoomSchema } from 'prisma/generated/zod';
import { updateRoomSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';
import { prismaTrpcErrorMapper } from '@/server/error';
import { TRPCError } from '@trpc/server';

export const updateRoom = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'PUT',
      path: '/room/{roomId}',
      protect: true,
    },
  })
  .input(updateRoomSchema)
  .output(RoomSchema)
  .mutation(async ({ input, ctx }) => {
    const administratorsInputCount = input.users?.reduce(
      (acc, user) => acc + (user.isAdministrator ? 1 : 0),
      0
    );

    if (administratorsInputCount && administratorsInputCount > 1)
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'Rooms cannot have more than 1 administrator.',
      });

    if (input.users) {
      await ctx.prisma.$transaction(
        input.users.map((user) =>
          ctx.prisma.roomOnUser.upsert({
            where: {
              userId_roomId: {
                roomId: input.roomId,
                userId: user.userId,
              },
            },
            create: {
              roomId: input.roomId,
              userId: user.userId,
              isAdministrator: user.isAdministrator,
            },
            update: {
              isAdministrator:
                user.isAdministrator === undefined && administratorsInputCount
                  ? false
                  : user.isAdministrator,
            },
          })
        )
      );
    }

    const room = await ctx.prisma.room
      .update({
        where: {
          id: input.roomId,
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
            : input.group === null
            ? {
                group: {
                  disconnect: true,
                },
              }
            : {}),
          ...(input.users
            ? {
                users: {
                  deleteMany: {
                    userId: {
                      notIn: input.users.map((user) => user.userId),
                    },
                  },
                },
              }
            : {}),
        },
      })
      .catch(prismaTrpcErrorMapper);

    return room;
  });
