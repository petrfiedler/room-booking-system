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

test('Should delete room booking as authenticated admin', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const roomBooking = await caller.room.booking.delete({
    roomBookingId: roomBookings[0]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should delete room booking for another user as authenticated admin', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const roomBooking = await caller.room.booking.delete({
    roomBookingId: roomBookings[2]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[2]!.id,
    roomId: rooms[1]!.id,
    state: 'WAITING',
    userId: users[1]!.id,
  });
});

test('Should delete room booking that owns user as authenticated', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const roomBooking = await caller.room.booking.delete({
    roomBookingId: roomBookings[2]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[2]!.id,
    roomId: rooms[1]!.id,
    state: 'WAITING',
    userId: users[1]!.id,
  });
});

test('Should not delete room booking that owns another user as authenticated', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.room.booking.delete({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});

test('Should delete room booking that owns another user as authenticated admin of room', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.roomOnUser.create({
    data: {
      userId: users[1]!.id,
      roomId: rooms[0]!.id,
      isAdministrator: true,
    },
  });

  const roomBooking = await caller.room.booking.delete({
    roomBookingId: roomBookings[0]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should delete room booking that owns another user as authenticated admin of group', async () => {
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

  const roomBooking = await caller.room.booking.delete({
    roomBookingId: roomBookings[0]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should delete room booking that owns another user as authenticated admin of superior group level 1', async () => {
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

  const roomBooking = await caller.room.booking.delete({
    roomBookingId: roomBookings[0]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should delete room booking that owns another user as authenticated admin of superior group level 2', async () => {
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

  const roomBooking = await caller.room.booking.delete({
    roomBookingId: roomBookings[0]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should delete room booking that owns another user as authenticated admin of superior group level 2 but with 1 iteration', async () => {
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

  const roomBooking = await caller.room.booking.delete({
    roomBookingId: roomBookings[0]!.id,
  });

  expect(roomBooking).toMatchObject({
    id: roomBookings[0]!.id,
    roomId: rooms[0]!.id,
    state: 'WAITING',
    userId: users[0]!.id,
  });
});

test('Should not delete room booking that owns another user as authenticated in room', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.roomOnUser.create({
    data: {
      userId: users[1]!.id,
      roomId: rooms[0]!.id,
    },
  });

  await expect(() =>
    caller.room.booking.delete({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});

test('Should not delete room booking that owns another user as authenticated user of group', async () => {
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
    caller.room.booking.delete({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});

test('Should not delete room booking that owns another user as authenticated user of superior group level 1', async () => {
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
    caller.room.booking.delete({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});

test('Should not delete room booking that owns another user as authenticated user of superior group level 2', async () => {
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
    caller.room.booking.delete({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});

test('Should not delete room booking that owns another user as authenticated user of superior group level 2 but with 1 iteration', async () => {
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
    caller.room.booking.delete({
      roomBookingId: roomBookings[0]!.id,
    })
  ).rejects.toThrow(
    new TRPCError({
      code: 'FORBIDDEN',
    })
  );
});

test('Should delete room booking by rest api', async () => {
  const { users, roomBookings } = await createTestPrismaData();

  const response = await axios.delete(
    `http://localhost:3000/api/room/booking/${roomBookings[0]!.id}`,
    {
      headers: {
        Authorization: `Bearer ${env.TEST_TOKEN}`,
      },
    }
  );

  expect(response.data).toMatchObject({
    id: roomBookings[0]!.id,
  });
});
