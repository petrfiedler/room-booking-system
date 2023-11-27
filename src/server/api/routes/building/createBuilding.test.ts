import { beforeEach, afterEach, expect, test } from 'vitest';
import { TRPCError } from '@trpc/server';
import { createTrpcTestCaller } from '@/server/utils/createTrpcTestCaller';
import { prisma } from '@/server/prisma';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';

afterEach(async () => {
  await prismaTestCallerCleanup();
});

test('Should create building as as authenticated admin', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const {
    id: _buildingId,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...groupResponse
  } = await caller.building.create({
    name: 'Test',
  });

  expect(groupResponse).toMatchInlineSnapshot(`
    {
      "name": "Test",
    }
  `);
});

test('Should not create new building if user is not administrator', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.building.create({
      name: 'Test',
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});
