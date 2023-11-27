import { afterEach, expect, test } from 'vitest';
import { TRPCError } from '@trpc/server';
import { createTrpcTestCaller } from '@/server/utils/createTrpcTestCaller';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';

afterEach(async () => {
  await prismaTestCallerCleanup();
});

test('Should delete building as as authenticated admin', async () => {
  const { users, buildings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const groupResponse = await caller.building.delete({
    buildingId: buildings[0]!.id,
  });

  expect(groupResponse).toMatchObject(buildings[0]!);
});

test('Should not delete building if user is not administrator', async () => {
  const { users, buildings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.building.delete({
      buildingId: buildings[1]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});
