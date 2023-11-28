import { afterEach, expect, test } from 'vitest';
import { prisma } from '@/server/prisma';
import { createTrpcTestCaller } from '@/server/utils/createTrpcTestCaller';
import { TRPCError } from '@trpc/server';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';
import axios from 'axios';
import { env } from 'process';

afterEach(async () => {
  await prismaTestCallerCleanup();
});

test('Should get all rooms as authenticated admin', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const roomsResponse = await caller.room.list({});

  expect(roomsResponse).toMatchObject(rooms);
});

test('Should get all public rooms as non authenticated', async () => {
  await createTestPrismaData();
  const caller = createTrpcTestCaller();

  const roomsResponse = (await caller.room.list({})).map((user) => ({
    ...user,
    id: null,
    buildingId: null,
    createdAt: null,
    updatedAt: null,
  }));

  expect(roomsResponse).toMatchInlineSnapshot(`
    [
      {
        "bookings": [],
        "buildingId": null,
        "createdAt": null,
        "group": null,
        "groupId": null,
        "id": null,
        "isPublic": true,
        "name": "room 4",
        "updatedAt": null,
        "users": [],
      },
    ]
  `);
});

test('Should not get private rooms as non authenticated with private filter', async () => {
  const caller = createTrpcTestCaller();

  await expect(() =>
    caller.room.list({
      isPublic: false,
    })
  ).rejects.toThrow(new TRPCError({ code: 'UNAUTHORIZED' }));
});

test('Should get private rooms that belongs to user as authenticated with private filter', async () => {
  const { users, rooms } = await createTestPrismaData();

  await prisma.roomOnUser.create({
    data: {
      userId: users[1]!.id,
      roomId: rooms[1]!.id,
    },
  });

  const caller = createTrpcTestCaller(users[1]!);

  const roomsResponse = (
    await caller.room.list({
      isPublic: false,
    })
  ).map((user) => ({
    ...user,
    id: null,
    buildingId: null,
    createdAt: null,
    updatedAt: null,
  }));

  expect(roomsResponse).toMatchObject([
    {
      bookings: [],
      buildingId: null,
      createdAt: null,
      group: null,
      groupId: null,
      id: null,
      isPublic: false,
      name: 'room 2',
      updatedAt: null,
      users: [
        {
          isAdministrator: false,
          roomId: rooms[1]!.id,
          userId: users[1]!.id,
        },
      ],
    },
  ]);
});

test('Should get private rooms that belongs to user as admin with private filter', async () => {
  const { users, rooms } = await createTestPrismaData();

  await prisma.roomOnUser.create({
    data: {
      roomId: rooms[1]!.id,
      userId: users[1]!.id,
      isAdministrator: true,
    },
  });

  const caller = createTrpcTestCaller(users[1]);

  const roomsResponse = (
    await caller.room.list({
      isPublic: false,
    })
  ).map((user) => ({
    ...user,
    id: null,
    buildingId: null,
    createdAt: null,
    updatedAt: null,
  }));

  expect(roomsResponse).toMatchObject([
    {
      bookings: [],
      buildingId: null,
      createdAt: null,
      group: null,
      groupId: null,
      id: null,
      isPublic: false,
      name: 'room 2',
      updatedAt: null,
      users: [
        {
          isAdministrator: true,
          roomId: rooms[1]!.id,
          userId: users[1]!.id,
        },
      ],
    },
  ]);
});

test('Should get rooms as admin with name filter', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const rooms = (
    await caller.room.list({
      name: 'room',
    })
  ).map((user) => ({
    ...user,
    id: null,
    buildingId: null,
    createdAt: null,
    updatedAt: null,
  }));

  expect(rooms).toMatchInlineSnapshot(`
    [
      {
        "bookings": [],
        "buildingId": null,
        "createdAt": null,
        "group": null,
        "groupId": null,
        "id": null,
        "isPublic": false,
        "name": "room 1",
        "updatedAt": null,
        "users": [],
      },
      {
        "bookings": [],
        "buildingId": null,
        "createdAt": null,
        "group": null,
        "groupId": null,
        "id": null,
        "isPublic": false,
        "name": "room 2",
        "updatedAt": null,
        "users": [],
      },
      {
        "bookings": [],
        "buildingId": null,
        "createdAt": null,
        "group": null,
        "groupId": null,
        "id": null,
        "isPublic": false,
        "name": "room 3",
        "updatedAt": null,
        "users": [],
      },
      {
        "bookings": [],
        "buildingId": null,
        "createdAt": null,
        "group": null,
        "groupId": null,
        "id": null,
        "isPublic": true,
        "name": "room 4",
        "updatedAt": null,
        "users": [],
      },
    ]
  `);
});

test('Should get rooms as admin with building filter', async () => {
  const { users, buildings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const rooms = (
    await caller.room.list({
      building: buildings[0]!.id,
    })
  ).map((user) => ({
    ...user,
    id: null,
    buildingId: null,
    createdAt: null,
    updatedAt: null,
  }));

  const roomsFromAnotherBuilding = (
    await caller.room.list({
      building: buildings[1]!.id,
    })
  ).map((user) => ({
    ...user,
    id: null,
    buildingId: null,
    createdAt: null,
    updatedAt: null,
  }));

  expect(rooms).toMatchInlineSnapshot(`
    [
      {
        "bookings": [],
        "buildingId": null,
        "createdAt": null,
        "group": null,
        "groupId": null,
        "id": null,
        "isPublic": false,
        "name": "room 1",
        "updatedAt": null,
        "users": [],
      },
      {
        "bookings": [],
        "buildingId": null,
        "createdAt": null,
        "group": null,
        "groupId": null,
        "id": null,
        "isPublic": false,
        "name": "room 2",
        "updatedAt": null,
        "users": [],
      },
    ]
  `);

  expect(roomsFromAnotherBuilding).toMatchInlineSnapshot(`
    [
      {
        "bookings": [],
        "buildingId": null,
        "createdAt": null,
        "group": null,
        "groupId": null,
        "id": null,
        "isPublic": false,
        "name": "room 3",
        "updatedAt": null,
        "users": [],
      },
      {
        "bookings": [],
        "buildingId": null,
        "createdAt": null,
        "group": null,
        "groupId": null,
        "id": null,
        "isPublic": true,
        "name": "room 4",
        "updatedAt": null,
        "users": [],
      },
    ]
  `);
});

test('Should get rooms by rest api', async () => {
  const { rooms } = await createTestPrismaData();

  const response = await axios.get(`http://localhost:3000/api/room`, {
    headers: {
      Authorization: `Bearer ${env.TEST_TOKEN}`,
    },
  });

  const testResponse = response.data.map((room: any) => ({
    id: room.id,
    isPublic: room.isPublic,
    name: room.name,
  }));

  expect(testResponse).toMatchObject(
    rooms.map((room) => ({
      id: room.id,
      isPublic: room.isPublic,
      name: room.name,
    }))
  );
});

test('Should get public rooms when unauthorized', async () => {
  const { rooms } = await createTestPrismaData();

  const response = await axios.get(`http://localhost:3000/api/room`);

  expect(response.data.length).toBe(1);

  expect(response.data[0].id).toBe(rooms[3]!.id);
});
