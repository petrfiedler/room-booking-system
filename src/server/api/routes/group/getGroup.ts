import { TRPCError } from '@trpc/server';
import { getGroupSchema } from '@/validation';
import {
  GroupOnUserSchema,
  GroupSchema,
  RoomSchema,
} from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { z } from 'zod';
import { getSuperiorGroups } from '@/server/utils/getSuperiorGroups';

export const getGroup = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/group/{groupId}',
      protect: true,
    },
  })
  .input(getGroupSchema)
  .output(
    GroupSchema.extend({
      users: z.array(GroupOnUserSchema),
      rooms: z.array(RoomSchema),
      groupChildren: z.array(GroupSchema),
    })
  )
  .query(async ({ input, ctx }) => {
    const group = await ctx.prisma.group.findUnique({
      where: {
        id: input.groupId,
      },
      include: {
        users: true,
        rooms: true,
        groupChildren: true,
      },
    });

    if (!group) throw new TRPCError({ code: 'NOT_FOUND' });

    if (ctx.session.user.isAdministrator) return group;

    const allGroups = await ctx.prisma.group.findMany();

    const superiorGroups = getSuperiorGroups({
      groupId: input.groupId,
      groups: allGroups,
    });

    const isUserInSuperiorGroup = await ctx.prisma.group.count({
      where: {
        id: {
          in: [...superiorGroups, input.groupId],
        },
        users: {
          some: {
            userId: ctx.session.user.id,
          },
        },
      },
    });

    if (isUserInSuperiorGroup === 0) throw new TRPCError({ code: 'FORBIDDEN' });

    return group;
  });
