import { BuildingSchema } from 'prisma/generated/zod';
import { updateBuildingSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const updateBuilding = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/building/update',
      protect: true,
    },
  })
  .input(updateBuildingSchema)
  .output(BuildingSchema)
  .mutation(async ({ input, ctx }) => {
    const building = await ctx.prisma.building.update({
      where: {
        id: input.buildingId,
      },
      data: {
        name: input.name,
      },
    });

    return building;
  });
