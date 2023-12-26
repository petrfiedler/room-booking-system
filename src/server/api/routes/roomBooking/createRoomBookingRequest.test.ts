import { afterEach, expect, test } from 'vitest';
import { TRPCError } from '@trpc/server';
import { createTrpcTestCaller } from '@/server/utils/createTrpcTestCaller';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';
import { prisma } from '@/server/prisma';
import axios from 'axios';
import { env } from '@/env.mjs';

afterEach(async () => {
  await prismaTestCallerCleanup();
});

test('Should create room booking as authenticated admin', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  const roomBooking = await caller.room.booking.create({
    userId: users[0]!.id,
    roomId: rooms[0]!.id,
    dateFrom: from,
    dateTo: to,
  });

  expect(roomBooking).toMatchObject({
    roomId: rooms[0]!.id,
    bookFrom: from,
    bookTo: to,
    userId: users[0]!.id,
    state: 'WAITING',
  });
});

test('Should create room booking for another user as authenticated admin', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  const roomBooking = await caller.room.booking.create({
    roomId: rooms[0]!.id,
    dateFrom: from,
    dateTo: to,
    userId: users[1]!.id,
  });

  expect(roomBooking).toMatchObject({
    roomId: rooms[0]!.id,
    userId: users[1]!.id,
    bookFrom: from,
    bookTo: to,
    state: 'WAITING',
  });
});

test('Should create room booking as room user', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  await prisma.roomOnUser.create({
    data: {
      userId: users[1]!.id,
      roomId: rooms[0]!.id,
    },
  });

  const roomBooking = await caller.room.booking.create({
    userId: users[1]!.id,
    roomId: rooms[0]!.id,
    dateFrom: from,
    dateTo: to,
  });

  expect(roomBooking).toMatchObject({
    roomId: rooms[0]!.id,
    bookFrom: from,
    bookTo: to,
    userId: users[1]!.id,
    state: 'WAITING',
  });
});

test('Should create room booking user as group user', async () => {
  const { users, rooms, groups } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[1]!.id,
    },
  });

  await prisma.group.update({
    where: {
      id: groups[1]!.id,
    },
    data: {
      rooms: {
        connect: {
          id: rooms[0]!.id,
        },
      },
    },
  });

  const roomBooking = await caller.room.booking.create({
    userId: users[1]!.id,
    roomId: rooms[0]!.id,
    dateFrom: from,
    dateTo: to,
  });

  expect(roomBooking).toMatchObject({
    roomId: rooms[0]!.id,
    userId: users[1]!.id,
    bookFrom: from,
    bookTo: to,
    state: 'WAITING',
  });
});

test('Should create room booking for another user as group admin', async () => {
  const { users, rooms, groups } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[1]!.id,
    },
  });

  await prisma.group.update({
    where: {
      id: groups[1]!.id,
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
    caller.room.booking.create({
      roomId: rooms[0]!.id,
      dateFrom: from,
      dateTo: to,
      userId: users[2]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should create room booking for another user as group admin', async () => {
  const { users, rooms, groups } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[1]!.id,
      isAdministrator: true,
    },
  });

  await prisma.group.update({
    where: {
      id: groups[1]!.id,
    },
    data: {
      rooms: {
        connect: {
          id: rooms[0]!.id,
        },
      },
    },
  });

  const roomBooking = await caller.room.booking.create({
    roomId: rooms[0]!.id,
    dateFrom: from,
    dateTo: to,
    userId: users[2]!.id,
  });

  expect(roomBooking).toMatchObject({
    roomId: rooms[0]!.id,
    userId: users[2]!.id,
    bookFrom: from,
    bookTo: to,
    state: 'WAITING',
  });
});

test('Should create room booking as level 1 superior group user', async () => {
  const { users, rooms, groups, inferiorGroupsLevel1 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[0]!.id,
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

  const roomBooking = await caller.room.booking.create({
    userId: users[1]!.id,
    roomId: rooms[0]!.id,

    dateFrom: from,
    dateTo: to,
  });

  expect(roomBooking).toMatchObject({
    roomId: rooms[0]!.id,
    userId: users[1]!.id,
    bookFrom: from,
    bookTo: to,
    state: 'WAITING',
  });
});

test('Should create room booking as level 1 superior group user', async () => {
  const { users, rooms, groups, inferiorGroupsLevel1 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[0]!.id,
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
    caller.room.booking.create({
      roomId: rooms[0]!.id,
      dateFrom: from,
      dateTo: to,
      userId: users[2]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should create room booking for another user as level 1 superior group admin', async () => {
  const { users, rooms, groups, inferiorGroupsLevel1 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[0]!.id,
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

  const roomBooking = await caller.room.booking.create({
    roomId: rooms[0]!.id,
    dateFrom: from,
    dateTo: to,
    userId: users[2]!.id,
  });

  expect(roomBooking).toMatchObject({
    roomId: rooms[0]!.id,
    userId: users[2]!.id,
    bookFrom: from,
    bookTo: to,
    state: 'WAITING',
  });
});

test('Should not create room booking for another user as level 2 superior group user', async () => {
  const { users, rooms, groups, inferiorGroupsLevel2 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[0]!.id,
    },
  });

  await prisma.group.update({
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
  });

  await expect(() =>
    caller.room.booking.create({
      roomId: rooms[0]!.id,
      dateFrom: from,
      dateTo: to,
      userId: users[2]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should create room booking for another user as level 2 superior group admin', async () => {
  const { users, rooms, groups, inferiorGroupsLevel2 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[0]!.id,
      isAdministrator: true,
    },
  });

  await prisma.group.update({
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
  });

  const roomBooking = await caller.room.booking.create({
    roomId: rooms[0]!.id,
    dateFrom: from,
    dateTo: to,
    userId: users[2]!.id,
  });

  expect(roomBooking).toMatchObject({
    roomId: rooms[0]!.id,
    userId: users[2]!.id,
    bookFrom: from,
    bookTo: to,
    state: 'WAITING',
  });
});

test('Should create room booking for another user as level 2 superior group admin but with 1 iteration', async () => {
  const { users, rooms, inferiorGroupsLevel1, inferiorGroupsLevel2 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: inferiorGroupsLevel1[0]!.id,
      isAdministrator: true,
    },
  });

  await prisma.group.update({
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
  });

  const roomBooking = await caller.room.booking.create({
    roomId: rooms[0]!.id,
    dateFrom: from,
    dateTo: to,
    userId: users[2]!.id,
  });

  expect(roomBooking).toMatchObject({
    roomId: rooms[0]!.id,
    userId: users[2]!.id,
    bookFrom: from,
    bookTo: to,
    state: 'WAITING',
  });
});

test('Should create room booking for another user as level 2 superior group admin but with 1 iteration', async () => {
  const { users, rooms, inferiorGroupsLevel1, inferiorGroupsLevel2 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: inferiorGroupsLevel1[0]!.id,
    },
  });

  await prisma.group.update({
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
  });

  await expect(() =>
    caller.room.booking.create({
      roomId: rooms[0]!.id,
      dateFrom: from,
      dateTo: to,
      userId: users[2]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should create room booking as authenticated user in public room', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  const roomBooking = await caller.room.booking.create({
    userId: users[1]!.id,
    roomId: rooms[3]!.id,
    dateFrom: from,
    dateTo: to,
  });

  expect(roomBooking).toMatchObject({
    roomId: rooms[3]!.id,
    bookFrom: from,
    bookTo: to,
    userId: users[1]!.id,
    state: 'WAITING',
  });
});

test('Should not create new room booking if user is not in room and the room is not public', async () => {
  const { users, rooms } = await createTestPrismaData();

  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.room.booking.create({
      userId: users[1]!.id,
      roomId: rooms[0]!.id,
      dateFrom: new Date(),
      dateTo: new Date(new Date().getTime() + 1000 * 60),
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should not create new room booking if some other booking was already resolver for that time', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();

  const caller = createTrpcTestCaller(users[0]);

  await caller.room.booking.resolve({
    roomBookingId: roomBookings[0]!.id,
    accept: true,
  });

  await expect(() =>
    caller.room.booking.create({
      userId: users[0]!.id,
      roomId: roomBookings[0]!.roomId,
      dateFrom: new Date(roomBookings[0]!.bookFrom.getTime() + 1),
      dateTo: new Date(roomBookings[0]!.bookTo.getTime() + 1),
    })
  ).rejects.toThrow(new TRPCError({ code: 'BAD_REQUEST' }));
});

test('Should create room booking by rest api', async () => {
  const { users, rooms } = await createTestPrismaData();

  const from = new Date(Date.now() + 1 * 60 * 60 * 1000);
  const to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000);

  const response = await axios.post(
    `http://localhost:3000/api/room/booking`,
    {
      userId: users[0]!.id,
      roomId: rooms[0]!.id,
      dateFrom: from.toISOString(),
      dateTo: to.toISOString(),
    },
    {
      headers: {
        Authorization: `Bearer ${env.TEST_TOKEN}`,
      },
    }
  );

  expect(response.data).toMatchObject({
    bookFrom: from.toISOString(),
    bookTo: to.toISOString(),
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});
