import { afterEach, expect, test } from 'vitest';
import { TRPCError } from '@trpc/server';
import { createTrpcTestCaller } from '@/server/utils/createTrpcTestCaller';
import { prisma } from '@/server/prisma';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';

afterEach(async () => {
  await prismaTestCallerCleanup();
});

test('Should update room as as authenticated admin', async () => {
  const { users, rooms, buildings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const {
    id: _roomId,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...roomResponse
  } = await caller.room.update({
    name: 'Test',
    roomId: rooms[0]!.id,
    isPublic: true,
  });

  expect(roomResponse).toStrictEqual({
    buildingId: buildings[0]!.id,
    groupId: null,
    isPublic: true,
    name: 'Test',
  });
});

test('Should update room as authenticated admin with building change', async () => {
  const { users, rooms, buildings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const {
    id: _roomId,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...roomResponse
  } = await caller.room.update({
    name: 'Test',
    roomId: rooms[0]!.id,
    building: buildings[2]!.id,
  });

  expect(roomResponse).toStrictEqual({
    buildingId: buildings[2]!.id,
    groupId: null,
    isPublic: false,
    name: 'Test',
  });
});

test('Should not create new room if user is not administrator', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.room.update({
      name: 'Test',
      roomId: rooms[0]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});
