import { TRPCError } from '@trpc/server';
import { getGroupSchema } from '@/validation';
import {
  GroupOnUserSchema,
  GroupSchema,
  RoomSchema,
} from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';
import { z } from 'zod';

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
    const group = await ctx.prisma.group.findFirst({
      where: {
        id: input.groupId,
        ...(ctx.session.user.isAdministrator
          ? {}
          : {
              users: {
                some: {
                  userId: ctx.session.user.id,
                },
              },
            }),
      },
      include: {
        users: true,
        rooms: true,
        groupChildren: true,
      },
    });

    if (!group)
      throw new TRPCError({ code: 'NOT_FOUND', message: 'Group not found.' });

    return group;
  });
