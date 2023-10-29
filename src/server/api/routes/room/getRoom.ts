import { TRPCError } from '@trpc/server';
import { getRoomSchema } from '@/validation';
import { RoomSchema } from 'prisma/generated/zod';
import { publicProcedure } from '../../procedures/publicProcedure';

export const getRoom = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/room/get',
      protect: true,
    },
  })
  .input(getRoomSchema)
  .output(RoomSchema)
  .query(async ({ input, ctx }) => {
    const room = await ctx.prisma.room.findFirst({
      where: {
        id: input.id,
        OR: [
          ctx.session?.user.id
            ? {
                isPublic: false,
                users: {
                  some: {
                    userId: ctx.session.user.id,
                  },
                },
              }
            : {},
          {
            isPublic: true,
          },
        ],
      },
    });

    if (!room) throw new TRPCError({ code: 'NOT_FOUND' });

    return room;
  });
