import { BuildingSchema } from 'prisma/generated/zod';
import { getBuildingsSchema } from '@/validation';
import { publicProcedure } from '../../procedures/publicProcedure';
import { z } from 'zod';

export const getBuildings = publicProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/building/list',
      protect: true,
    },
  })
  .input(getBuildingsSchema)
  .output(z.array(BuildingSchema))
  .query(async ({ input, ctx }) => {
    const buildings = await ctx.prisma.building.findMany({
      where: {
        id: {
          in: input.ids?.in,
          notIn: input.ids?.notIn,
        },
        name: {
          search: input.name,
        },
      },
    });

    return buildings;
  });
