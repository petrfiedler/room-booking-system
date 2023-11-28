import { afterEach, expect, test } from 'vitest';
import { TRPCError } from '@trpc/server';
import { createTrpcTestCaller } from '@/server/utils/createTrpcTestCaller';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';
import axios from 'axios';
import { env } from '@/env.mjs';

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

test('Should delete group by rest api', async () => {
  const { groups } = await createTestPrismaData();

  const response = await axios.delete(
    `http://localhost:3000/api/group/${groups[0]!.id}`,
    {
      headers: {
        Authorization: `Bearer ${env.TEST_TOKEN}`,
      },
    }
  );

  expect(response.data).toMatchObject({
    id: groups[0]!.id,
    name: 'group 1',
    parentGroupId: null,
  });
});

test('Should not delete group by rest api if unauthorized', async () => {
  const { groups } = await createTestPrismaData();

  await expect(() =>
    axios.delete(`http://localhost:3000/api/group/${groups[0]!.id}`)
  ).rejects.toThrow('Request failed with status code 401');
});
