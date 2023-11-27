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

test('Should update building as as authenticated admin', async () => {
  const { users, buildings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const {
    id: _buildingId,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...buildingResponse
  } = await caller.building.update({
    buildingId: buildings[0]!.id,
    name: 'New name',
  });

  expect(buildingResponse).toMatchInlineSnapshot(`
    {
      "name": "New name",
    }
  `);
});

test('Should not update new building if user is not administrator', async () => {
  const { users, buildings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.building.update({
      buildingId: buildings[0]!.id,
      name: 'New name',
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});
