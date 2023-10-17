import { TRPCError } from '@trpc/server';
import { z } from 'zod';
import { getRoomSchemaLoose } from '@/validation';
import { RoomSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../procedures/authedProcedure';
import { parseLooseSchema } from '../parseLooseSchema';

export const getRoom = authedProcedure
  .meta({ openapi: { enabled: true, method: 'GET', path: '/room', protect: true } })
  .input(getRoomSchemaLoose)
  .output(RoomSchema)
  .query(async ({ input, ctx }) => {
    const parsedIdParseResult = parseLooseSchema({
      input: input.id,
      schema: z.string(),
    });

    const group = await ctx.prisma.room.findUnique({
      where: {
        id: parsedIdParseResult,
      },
    });

    if (!group) throw new TRPCError({ code: 'NOT_FOUND', message: 'Group not found.' });

    return group;
  });
