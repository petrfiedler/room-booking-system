import { z } from 'zod';
import { getGroupsSchema } from '@/validation';
import { GroupSchema } from 'prisma/generated/zod';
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
  .output(z.array(GroupSchema))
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
          rooms: {
            include: {
              room: true,
            },
          },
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
        rooms: {
          include: {
            room: true,
          },
        },
      },
    });
  });
