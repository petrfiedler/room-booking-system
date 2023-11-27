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

test('Should create group as as authenticated admin', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const {
    id: _groupId,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...groupResponse
  } = await caller.group.create({
    name: 'Test',
  });

  expect(groupResponse).toMatchInlineSnapshot(`
    {
      "name": "Test",
      "parentGroupId": null,
    }
  `);
});

test('Should not create new room if user is not administrator', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.group.create({
      name: 'Test',
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});
