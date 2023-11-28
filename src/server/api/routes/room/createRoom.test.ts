import { beforeEach, afterEach, expect, test } from 'vitest';
import { TRPCError } from '@trpc/server';
import { createTrpcTestCaller } from '@/server/utils/createTrpcTestCaller';
import { prisma } from '@/server/prisma';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';
import axios from 'axios';
import { env } from '@/env.mjs';

afterEach(async () => {
  await prismaTestCallerCleanup();
});

test('Should create room as as authenticated admin', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const building = await caller.building.create({
    name: 'Test',
  });

  const {
    id: _roomId,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...roomResponse
  } = await caller.room.create({
    name: 'Test',
    building: building.id,
  });

  expect(roomResponse).toStrictEqual({
    buildingId: building.id,
    groupId: null,
    isPublic: false,
    name: 'Test',
  });
});

test('Should create room as as authenticated admin', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const building = await caller.building.create({
    name: 'Test',
  });

  const {
    id: _roomId,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...roomResponse
  } = await caller.room.create({
    name: 'Test',
    building: building.id,
  });

  expect(roomResponse).toStrictEqual({
    buildingId: building.id,
    groupId: null,
    isPublic: false,
    name: 'Test',
  });
});

test('Should create new room by rest api', async () => {
  const { buildings } = await createTestPrismaData();

  const response = await axios.post(
    'http://localhost:3000/api/room',
    {
      name: 'Test',
      building: buildings[0]!.id,
    },
    {
      headers: {
        Authorization: `Bearer ${env.TEST_TOKEN}`,
      },
    }
  );

  expect(response.data).toMatchObject({
    buildingId: buildings[0]!.id,
    groupId: null,
    isPublic: false,
    name: 'Test',
  });
});

test('Should not create room by rest api if unauthorized', async () => {
  const { buildings } = await createTestPrismaData();

  await expect(() =>
    axios.post(`http://localhost:3000/api/room`, {
      name: 'NEW NAME',
      buildingId: buildings[0]!.id,
    })
  ).rejects.toThrow('Request failed with status code 401');
});
