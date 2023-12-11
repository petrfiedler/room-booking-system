import { z } from 'zod';
import { AccountSchema, UserSchema } from 'prisma/generated/zod';
import { publicProcedure } from '../procedures/publicProcedure';
import { getUsersSchema } from '@/validation';
import { User } from '@prisma/client';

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
  .output(
    z.array(
      UserSchema.omit({ password: true }).extend({
        accounts: z.array(AccountSchema),
      })
    )
  )
  .query(async ({ input, ctx }) => {
    const results: User[] | undefined = input.name
      ? await ctx.prisma.$queryRaw`
      SELECT *
      FROM "User"
      WHERE unaccent(name) ILIKE '%' || unaccent(${input.name}) || '%'
    `
      : undefined;

    const users = await ctx.prisma.user.findMany({
      where: {
        id: {
          in: results?.map((user) => user.id),
        },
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
        accounts: true,
      },
    });

    return users;
  });
