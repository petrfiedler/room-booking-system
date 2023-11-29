import { z } from 'zod';
import { UserSchema } from 'prisma/generated/zod';
import { publicProcedure } from '../procedures/publicProcedure';
import { getUsersSchema } from '@/validation';

export const getUsers = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/users',
      protect: true,
    },
  })
  .input(getUsersSchema)
  .output(z.array(UserSchema.omit({ password: true })))
  .query(async ({ input, ctx }) => {
    const users = await ctx.prisma.user.findMany({
      where: {
        ...(input.roomId
          ? {
              rooms: {
                some: {
                  roomId: input.roomId,
                },
              },
            }
          : {}),
        ...(input.groupId
          ? {
              groups: {
                some: {
                  groupId: input.groupId,
                },
              },
            }
          : {}),
      },
      select: {
        id: true,
        name: true,
        email: true,
        emailVerified: true,
        isAdministrator: true,
        image: true,
      },
    });

    return users;
  });
