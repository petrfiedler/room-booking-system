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

test('Should update group as as authenticated admin', async () => {
  const { users, groups } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const {
    id: _groupId,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...groupResponse
  } = await caller.group.update({
    groupId: groups[0]!.id,
    name: 'New name',
  });

  expect(groupResponse).toMatchInlineSnapshot(`
    {
      "name": "New name",
      "parentGroupId": null,
    }
  `);
});

test('Should not update griup if user is not administrator', async () => {
  const { users, groups } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.group.update({
      groupId: groups[0]!.id,
      name: 'New name',
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});
