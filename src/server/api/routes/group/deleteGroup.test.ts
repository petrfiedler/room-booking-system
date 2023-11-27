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

test('Should delete group as as authenticated admin', async () => {
  const { users, groups } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const groupResponse = await caller.group.delete({
    groupId: groups[0]!.id,
  });

  expect(groupResponse).toMatchObject(groups[0]!);
});

test('Should not delete group if user is not administrator', async () => {
  const { users, groups } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.group.delete({
      groupId: groups[1]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});
