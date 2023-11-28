import { BuildingSchema } from 'prisma/generated/zod';
import { getBuildingSchema } from '@/validation';
import { publicProcedure } from '../../procedures/publicProcedure';
import { TRPCError } from '@trpc/server';

export const getBuilding = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/building/{buildingId}',
      protect: true,
    },
  })
  .input(getBuildingSchema)
  .output(BuildingSchema)
  .query(async ({ input, ctx }) => {
    const building = await ctx.prisma.building.findUnique({
      where: {
        id: input.buildingId,
      },
    });

    if (!building) throw new TRPCError({ code: 'NOT_FOUND' });

    return building;
  });
