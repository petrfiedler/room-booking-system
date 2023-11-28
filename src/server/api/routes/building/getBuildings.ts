import { BuildingSchema } from 'prisma/generated/zod';
import { getBuildingsSchema } from '@/validation';
import { publicProcedure } from '../../procedures/publicProcedure';
import { z } from 'zod';

export const getBuildings = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'GET',
      path: '/building',
      protect: true,
    },
  })
  .input(getBuildingsSchema)
  .output(z.array(BuildingSchema))
  .query(async ({ input, ctx }) => {
    const buildings = await ctx.prisma.building.findMany({
      where: {
        name: {
          search: input.name,
        },
      },
    });

    return buildings;
  });
