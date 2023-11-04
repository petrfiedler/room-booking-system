import { TRPCError } from '@trpc/server';
import { getGroupSchema } from '@/validation';
import { GroupSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../../procedures/authedProcedure';

export const getGroup = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/group/get',
      protect: true,
    },
  })
  .input(getGroupSchema)
  .output(GroupSchema)
  .query(async ({ input, ctx }) => {
    const group = await ctx.prisma.group.findFirst({
      where: {
        id: input.id,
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
        rooms: {
          include: {
            room: true,
          },
        },
      },
    });

    if (!group)
      throw new TRPCError({ code: 'NOT_FOUND', message: 'Group not found.' });

    return group;
  });
