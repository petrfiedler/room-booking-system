import { z } from 'zod';
import { getGroupsSchema } from '@/validation';
import { GroupSchema, RoomSchema } from 'prisma/generated/zod';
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
        rooms: z.array(RoomSchema),
      })
    )
  )
  .query(async ({ input, ctx }) => {
    if (ctx.session.user.isAdministrator)
      return ctx.prisma.group.findMany({
        where: {
          id: {
            in: input.ids,
          },
          name: {
            search: input.name,
          },
        },
        include: {
          rooms: true,
        },
      });

    return ctx.prisma.group.findMany({
      where: {
        id: {
          in: input.ids,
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
        rooms: true,
      },
    });
  });
