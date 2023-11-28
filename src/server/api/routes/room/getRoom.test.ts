import { prisma } from '@/server/prisma';
import { afterEach, expect, test } from 'vitest';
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

test('Should get one level inferior rooms as authenticated superior group user', async () => {
  const { users, rooms, groups, inferiorGroupsLevel1 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[0]!.id,
      isAdministrator: true,
    },
  });

  expect(inferiorGroupsLevel1[0]!.parentGroupId).toBe(groups[0]!.id);

  const inferiorGroupUpdate = await prisma.group.update({
    where: {
      id: inferiorGroupsLevel1[0]!.id,
    },
    data: {
      rooms: {
        connect: {
          id: rooms[0]!.id,
        },
      },
    },
    include: {
      rooms: true,
    },
  });

  expect(inferiorGroupUpdate.rooms).toMatchObject([
    await prisma.room.findUnique({
      where: {
        id: rooms[0]!.id,
      },
    }),
  ]);

  const roomResponse = await caller.room.get({
    roomId: rooms[0]!.id,
  });

  const actualRoom = await prisma.room.findUnique({
    where: {
      id: rooms[0]!.id,
    },
  });

  expect(roomResponse).toMatchObject(actualRoom!);
});

test('Should not get superior rooms as authenticated inferior group user level 1', async () => {
  const { users, rooms, groups, inferiorGroupsLevel1 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: inferiorGroupsLevel1[0]!.id,
      isAdministrator: true,
    },
  });

  await prisma.group.update({
    where: {
      id: groups[0]!.id,
    },
    data: {
      rooms: {
        connect: {
          id: rooms[0]!.id,
        },
      },
    },
  });

  await expect(() =>
    caller.room.get({
      roomId: rooms[0]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should get 2 levels down inferior rooms as authenticated superior group user', async () => {
  const { users, rooms, groups, inferiorGroupsLevel1, inferiorGroupsLevel2 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[0]!.id,
      isAdministrator: true,
    },
  });

  expect(inferiorGroupsLevel1[0]!.parentGroupId).toBe(groups[0]!.id);

  const inferiorGroupUpdate = await prisma.group.update({
    where: {
      id: inferiorGroupsLevel2[0]!.id,
    },
    data: {
      rooms: {
        connect: {
          id: rooms[0]!.id,
        },
      },
    },
    include: {
      rooms: true,
    },
  });

  expect(inferiorGroupUpdate.rooms).toMatchObject([
    await prisma.room.findUnique({
      where: {
        id: rooms[0]!.id,
      },
    }),
  ]);

  const roomResponse = await caller.room.get({
    roomId: rooms[0]!.id,
  });

  const actualRoom = await prisma.room.findUnique({
    where: {
      id: rooms[0]!.id,
    },
  });

  expect(roomResponse).toMatchObject(actualRoom!);
});

test('Should not get superioer rooms as authenticated inferior group user level 2, but the iteration is 1', async () => {
  const { users, rooms, groups, inferiorGroupsLevel1, inferiorGroupsLevel2 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: inferiorGroupsLevel2[0]!.id,
      isAdministrator: true,
    },
  });

  await prisma.group.update({
    where: {
      id: inferiorGroupsLevel1[0]!.id,
    },
    data: {
      rooms: {
        connect: {
          id: rooms[0]!.id,
        },
      },
    },
  });

  await expect(() =>
    caller.room.get({
      roomId: rooms[0]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should get room by rest api', async () => {
  const { rooms, buildings } = await createTestPrismaData();

  const response = await axios.get(
    `http://localhost:3000/api/room/${rooms[0]!.id}`,
    {
      headers: {
        Authorization: `Bearer ${env.TEST_TOKEN}`,
      },
    }
  );

  expect(response.data).toMatchObject({
    buildingId: buildings[0]!.id,
    group: null,
    groupId: null,
    id: rooms[0]!.id,
    isPublic: false,
    name: 'room 1',
    users: [],
  });
});

test('Should not get room by rest api if unauthorized', async () => {
  const { rooms } = await createTestPrismaData();

  await expect(() =>
    axios.get(`http://localhost:3000/api/room/${rooms[0]!.id}`)
  ).rejects.toThrow();
});
