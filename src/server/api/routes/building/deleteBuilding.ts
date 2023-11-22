import { BuildingSchema } from 'prisma/generated/zod';
import { deleteBuildingSchema } from '@/validation';
import { administratorProcedure } from '../../procedures/administratorProcedure';

export const deleteBuilding = administratorProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'POST',
      path: '/building/delete',
      protect: true,
    },
  })
  .input(deleteBuildingSchema)
  .output(BuildingSchema)
  .mutation(async ({ input, ctx }) => {
    const building = await ctx.prisma.building.delete({
      where: {
        id: input.buildingId,
      },
    });

    return building;
  });
