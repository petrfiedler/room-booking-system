import { afterEach, expect, test } from 'vitest';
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

test('Should delete room as as authenticated admin', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const deletedRoom = await caller.room.delete({
    roomId: rooms[0]!.id,
  });

  expect(deletedRoom).toMatchObject(rooms[0]!);
});

test('Should not delete room if user is not administrator', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.room.delete({
      roomId: rooms[0]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should delete room by rest api', async () => {
  const { rooms, buildings } = await createTestPrismaData();

  const response = await axios.delete(
    `http://localhost:3000/api/room/${rooms[0]!.id}`,
    {
      headers: {
        Authorization: `Bearer ${env.TEST_TOKEN}`,
      },
    }
  );

  expect(response.data).toMatchObject({
    buildingId: buildings[0]!.id,
    groupId: null,
    id: rooms[0]!.id,
    isPublic: false,
    name: 'room 1',
  });
});

test('Should not delete room by rest api if unauthorized', async () => {
  const { rooms } = await createTestPrismaData();

  await expect(() =>
    axios.delete(`http://localhost:3000/api/room/${rooms[0]!.id}`)
  ).rejects.toThrow('Request failed with status code 401');
});
