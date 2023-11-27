import { prisma } from '@/server/prisma';
import { afterEach, expect, test } from 'vitest';
import { createTrpcTestCaller } from '@/server/utils/createTrpcTestCaller';
import { TRPCError } from '@trpc/server';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';

afterEach(async () => {
  await prismaTestCallerCleanup();
});

test('Should get room as authenticated admin', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const {
    id: _roomId,
    buildingId,
    createdAt,
    updatedAt,
    ...roomResponse
  } = await caller.room.get({
    roomId: rooms[0]!.id,
  });

  expect(roomResponse).toMatchInlineSnapshot(`
    {
      "group": null,
      "groupId": null,
      "isPublic": false,
      "name": "room 1",
      "users": [],
    }
  `);
});

test('Should not get room that does not exists', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.room.get({
      roomId: 'random id kek',
    })
  ).rejects.toThrow(new TRPCError({ code: 'NOT_FOUND' }));
});

test('Should not get room as non authenticated', async () => {
  const { rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller();

  expect(() =>
    caller.room.get({
      roomId: rooms[0]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'UNAUTHORIZED' }));
});

test('Should not get room as authenticated non admin', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  expect(() =>
    caller.room.get({
      roomId: rooms[0]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should get room as authenticated non admin but in room', async () => {
  const { users, rooms } = await createTestPrismaData();

  await prisma.roomOnUser.create({
    data: {
      userId: users[1]!.id,
      roomId: rooms[1]!.id,
    },
  });

  const caller = createTrpcTestCaller(users[1]);

  const {
    id: _roomId,
    buildingId,
    createdAt,
    updatedAt,
    ...roomResponse
  } = await caller.room.get({
    roomId: rooms[1]!.id,
  });

  expect(roomResponse).toMatchObject({
    group: null,
    groupId: null,
    isPublic: false,
    name: 'room 2',
    users: [
      {
        isAdministrator: false,
        roomId: rooms[1]!.id,
        userId: users[1]!.id,
      },
    ],
  });
});

test('Should get room as authenticated non admin but admin in room', async () => {
  const { users, rooms } = await createTestPrismaData();

  await prisma.roomOnUser.create({
    data: {
      userId: users[1]!.id,
      roomId: rooms[1]!.id,
      isAdministrator: true,
    },
  });

  const caller = createTrpcTestCaller(users[1]);

  const {
    id: _roomId,
    buildingId,
    createdAt,
    updatedAt,
    ...roomResponse
  } = await caller.room.get({
    roomId: rooms[1]!.id,
  });

  expect(roomResponse).toMatchObject({
    group: null,
    groupId: null,
    isPublic: false,
    name: 'room 2',
    users: [
      {
        isAdministrator: true,
        roomId: rooms[1]!.id,
        userId: users[1]!.id,
      },
    ],
  });
});
