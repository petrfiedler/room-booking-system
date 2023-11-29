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

test('Should update building by rest api', async () => {
  const { buildings } = await createTestPrismaData();

  const response = await axios.put(
    `http://localhost:3000/api/building/${buildings[0]!.id}`,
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
    id: buildings[0]!.id,
    name: 'NEW NAME',
  });
});

test('Should not update building by rest api if unauthorized', async () => {
  const { buildings } = await createTestPrismaData();

  await expect(() =>
    axios.put(`http://localhost:3000/api/building/${buildings[0]!.id}`, {
      name: 'NEW NAME',
    })
  ).rejects.toThrow('Request failed with status code 401');
});
