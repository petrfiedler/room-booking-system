import { afterEach, expect, test } from 'vitest';
import { TRPCError } from '@trpc/server';
import { createTrpcTestCaller } from '@/server/utils/createTrpcTestCaller';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';
import { prisma } from '@/server/prisma';

afterEach(async () => {
  await prismaTestCallerCleanup();
});

test('Should update room booking as authenticated admin', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const newDateFrom = new Date(roomBookings[0]!.bookFrom.getTime() + 333);

  const roomBooking = await caller.room.booking.update({
    roomBookingId: roomBookings[0]!.id,
    dateFrom: newDateFrom,
  });

  expect(roomBooking).toMatchObject({
    bookFrom: newDateFrom,
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should update room booking for another user as authenticated admin', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const newDateFrom = new Date(roomBookings[0]!.bookFrom.getTime() + 333);

  const roomBooking = await caller.room.booking.update({
    roomBookingId: roomBookings[2]!.id,
    dateFrom: newDateFrom,
  });

  expect(roomBooking).toMatchObject({
    bookFrom: newDateFrom,
    id: roomBookings[2]!.id,
    roomId: rooms[1]!.id,
    state: 'WAITING',
    userId: users[1]!.id,
  });
});

test('Should update room booking that owns user as authenticated', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const roomBooking = await caller.room.booking.update({
    roomBookingId: roomBookings[2]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[2]!.id,
    roomId: rooms[1]!.id,
    state: 'WAITING',
    userId: users[1]!.id,
  });
});

test('Should not update room booking that owns another user as authenticated', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.room.booking.update({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});

test('Should update room booking that owns another user as authenticated admin of room', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.roomOnUser.create({
    data: {
      userId: users[1]!.id,
      roomId: rooms[0]!.id,
      isAdministrator: true,
    },
  });

  const roomBooking = await caller.room.booking.update({
    roomBookingId: roomBookings[0]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should update room booking that owns another user as authenticated admin of group', async () => {
  const { users, rooms, roomBookings, groups } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[0]!.id,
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

  const roomBooking = await caller.room.booking.update({
    roomBookingId: roomBookings[0]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should update room booking that owns another user as authenticated admin of superior group level 1', async () => {
  const { users, rooms, roomBookings, groups, inferiorGroupsLevel1 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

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

  const roomBooking = await caller.room.booking.update({
    roomBookingId: roomBookings[0]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should update room booking that owns another user as authenticated admin of superior group level 2', async () => {
  const { users, rooms, roomBookings, groups, inferiorGroupsLevel2 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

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

  const roomBooking = await caller.room.booking.update({
    roomBookingId: roomBookings[0]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should update room booking that owns another user as authenticated admin of superior group level 2 but with 1 iteration', async () => {
  const {
    users,
    rooms,
    roomBookings,
    groups,
    inferiorGroupsLevel1,
    inferiorGroupsLevel2,
  } = await createTestPrismaData();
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

  const roomBooking = await caller.room.booking.update({
    roomBookingId: roomBookings[0]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should not update room booking that owns another user as authenticated in room', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.roomOnUser.create({
    data: {
      userId: users[1]!.id,
      roomId: rooms[0]!.id,
    },
  });

  await expect(() =>
    caller.room.booking.update({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});

test('Should not update room booking that owns another user as authenticated user of group', async () => {
  const { users, rooms, roomBookings, groups } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.groupOnUser.create({
    data: {
      userId: users[1]!.id,
      groupId: groups[0]!.id,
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
    caller.room.booking.update({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});

test('Should not update room booking that owns another user as authenticated user of superior group level 1', async () => {
  const { users, rooms, roomBookings, groups, inferiorGroupsLevel1 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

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
    caller.room.booking.update({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});

test('Should not update room booking that owns another user as authenticated user of superior group level 2', async () => {
  const { users, rooms, roomBookings, groups, inferiorGroupsLevel2 } =
    await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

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
    caller.room.booking.update({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});

test('Should not update room booking that owns another user as authenticated user of superior group level 2 but with 1 iteration', async () => {
  const {
    users,
    rooms,
    roomBookings,
    groups,
    inferiorGroupsLevel1,
    inferiorGroupsLevel2,
  } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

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
    caller.room.booking.update({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});
