import { z } from 'zod';
import { getGroupsSchema } from '@/validation';
import {
  GroupOnUserSchema,
  GroupSchema,
  RoomSchema,
} from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';

export const getGroups = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/list',
      protect: true,
    },
  })
  .input(getGroupsSchema)
  .output(
    z.array(
      GroupSchema.extend({
        users: z.array(GroupOnUserSchema),
        rooms: z.array(RoomSchema),
        groupChildren: z.array(GroupSchema),
      })
    )
  )
  .query(async ({ input, ctx }) => {
    if (ctx.session.user.isAdministrator)
      return ctx.prisma.group.findMany({
        where: {
          id: {
            in: input.ids?.in,
            notIn: input.ids?.notIn,
          },
          name: {
            search: input.name,
          },
        },
        include: {
          users: true,
          rooms: true,
          groupChildren: true,
        },
      });

    return ctx.prisma.group.findMany({
      where: {
        id: {
          in: input.ids?.in,
          notIn: input.ids?.notIn,
        },
        name: {
          search: input.name,
        },
        users: {
          some: {
            userId: ctx.session.user.id,
          },
        },
      },
      include: {
        users: true,
        rooms: true,
        groupChildren: true,
      },
    });
  });
