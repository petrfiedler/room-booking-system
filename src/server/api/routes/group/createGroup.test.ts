import { afterEach, expect, test } from 'vitest';
import { TRPCError } from '@trpc/server';
import { createTrpcTestCaller } from '@/server/utils/createTrpcTestCaller';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';
import axios from 'axios';
import { env } from 'process';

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

test('Should create new group by rest api', async () => {
  await createTestPrismaData();

  const response = await axios.post(
    'http://localhost:3000/api/group',
    {
      name: 'Test',
    },
    {
      headers: {
        Authorization: `Bearer ${env.TEST_TOKEN}`,
      },
    }
  );

  expect(response.data).toMatchObject({
    name: 'Test',
  });
});

test('Should not create group by rest api if unauthorized', async () => {
  await createTestPrismaData();

  await expect(() =>
    axios.post(`http://localhost:3000/api/group`, {
      name: 'NEW NAME',
    })
  ).rejects.toThrow('Request failed with status code 401');
});
