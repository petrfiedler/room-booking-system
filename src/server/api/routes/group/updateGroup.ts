import { GroupSchema } from 'prisma/generated/zod';
import { updateGroupSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';
import { prismaTrpcErrorMapper } from '@/server/error';
import { TRPCError } from '@trpc/server';
import { getInferiorGroups } from '@/server/utils/getInferiorGroups';

export const updateGroup = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'PUT',
      path: '/group/{groupId}',
      protect: true,
    },
  })
  .input(updateGroupSchema)
  .output(GroupSchema)
  .mutation(async ({ input, ctx }) => {
    if (input.parentGroupId) {
      const allGroups = await ctx.prisma.group.findMany();

      const inferiorGroups = getInferiorGroups({
        groupId: input.groupId,
        groups: allGroups,
      });

      if (inferiorGroups.includes(input.parentGroupId))
        throw new TRPCError({
          code: 'BAD_REQUEST',
          message: 'Inferior group cannot be parent of its parent.',
        });
    }

    if (input.users) {
      await ctx.prisma.$transaction(
        input.users.map((user) =>
          ctx.prisma.groupOnUser.upsert({
            where: {
              userId_groupId: {
                groupId: input.groupId,
                userId: user.userId,
              },
            },
            create: {
              groupId: input.groupId,
              userId: user.userId,
              isAdministrator: user.isAdministrator,
            },
            update: {
              isAdministrator: user.isAdministrator,
            },
          })
        )
      );
    }

    const group = await ctx.prisma.group
      .update({
        where: {
          id: input.groupId,
        },
        data: {
          parentGroupId: input.parentGroupId,
          name: input.name,
          ...(input.groupChildren
            ? {
                groupChildren: {
                  set: input.groupChildren.map((groupChildId) => ({
                    id: groupChildId,
                  })),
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
          ...(input.rooms
            ? {
                rooms: {
                  set: input.rooms.map((roomId) => ({ id: roomId })),
                },
              }
            : {}),
        },
      })
      .catch(prismaTrpcErrorMapper);

    return group;
  });
