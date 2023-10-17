import { z } from 'zod';
import { getRoomsSchemaLoose } from '@/validation';
import { RoomSchema } from 'prisma/generated/zod';
import { authedProcedure } from '../procedures/authedProcedure';
import { parseLooseSchema } from '../parseLooseSchema';

export const getRooms = authedProcedure
  .meta({ openapi: { enabled: true, method: 'GET', path: '/rooms', protect: true } })
  .input(getRoomsSchemaLoose)
  .output(z.array(RoomSchema))
  .query(async ({ input, ctx }) => {
    const parsedIdsParseResult = parseLooseSchema({
      input: input.ids,
      schema: z.array(z.string()),
    });

    const users = await ctx.prisma.room.findMany({
      where: {
        id: {
          in: parsedIdsParseResult,
        },
      },
    });

    return users;
  });
