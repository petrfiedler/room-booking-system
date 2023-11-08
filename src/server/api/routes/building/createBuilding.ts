import { BuildingSchema } from 'prisma/generated/zod';
import { createBuildingSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const createBuilding = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/building/create',
      protect: true,
    },
  })
  .input(createBuildingSchema)
  .output(BuildingSchema)
  .mutation(async ({ input, ctx }) => {
    const building = await ctx.prisma.building.create({
      data: {
        name: input.name,
      },
    });

    return building;
  });
