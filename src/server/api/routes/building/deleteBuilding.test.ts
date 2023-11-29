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

test('Should delete building by rest api', async () => {
  const { buildings } = await createTestPrismaData();

  const response = await axios.delete(
    `http://localhost:3000/api/building/${buildings[0]!.id}`,
    {
      headers: {
        Authorization: `Bearer ${env.TEST_TOKEN}`,
      },
    }
  );

  expect(response.data).toMatchObject({
    id: buildings[0]!.id,
    name: 'building 1',
  });
});

test('Should not delete building by rest api if unauthorized', async () => {
  const { buildings } = await createTestPrismaData();

  await expect(() =>
    axios.delete(`http://localhost:3000/api/building/${buildings[0]!.id}`)
  ).rejects.toThrow('Request failed with status code 401');
});
