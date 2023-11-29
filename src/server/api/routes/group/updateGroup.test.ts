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

test('Should update group by rest api', async () => {
  const { groups } = await createTestPrismaData();

  const response = await axios.put(
    `http://localhost:3000/api/group/${groups[0]!.id}`,
    {
      name: 'NEW NAME',
    },
    {
      headers: {
        Authorization: `Bearer ${env.TEST_TOKEN}`,
      },
    }
  );

  expect(response.data).toMatchObject({
    id: groups[0]!.id,
    name: 'NEW NAME',
    parentGroupId: null,
  });
});

test('Should not update group by rest api if unauthorized', async () => {
  const { groups } = await createTestPrismaData();

  await expect(() =>
    axios.put(`http://localhost:3000/api/group/${groups[0]!.id}`, {
      name: 'NEW NAME',
    })
  ).rejects.toThrow('Request failed with status code 401');
});
