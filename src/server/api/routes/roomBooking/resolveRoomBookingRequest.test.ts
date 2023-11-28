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

test('Should resolve room booking as authenticated admin', async () => {
  const { users, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const roomBooking = await caller.room.booking.resolve({
    roomBookingId: roomBookings[0]!.id,
    accept: true,
  });

  expect(roomBooking).toMatchObject({
    bookFrom: roomBookings[0]!.bookFrom,
    bookTo: roomBookings[0]!.bookTo,
    id: roomBookings[0]!.id,
    roomId: roomBookings[0]!.roomId,
    state: 'ACCEPTED',
    userId: users[0]!.id,
  });
});

test('Should resolve room booking that owns another user as authenticated admin', async () => {
  const { users, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const roomBooking = await caller.room.booking.resolve({
    roomBookingId: roomBookings[2]!.id,
    accept: true,
  });

  expect(roomBooking).toMatchObject({
    bookFrom: roomBookings[2]!.bookFrom,
    bookTo: roomBookings[2]!.bookTo,
    id: roomBookings[2]!.id,
    roomId: roomBookings[2]!.roomId,
    state: 'ACCEPTED',
    userId: users[1]!.id,
  });
});

test('Should resolve room booking that owns another user as authenticated room admin', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.roomOnUser.create({
    data: {
      userId: users[1]!.id,
      roomId: rooms[0]!.id,
      isAdministrator: true,
    },
  });

  const roomBooking = await caller.room.booking.resolve({
    roomBookingId: roomBookings[0]!.id,
    accept: true,
  });

  expect(roomBooking).toMatchObject({
    bookFrom: roomBookings[0]!.bookFrom,
    bookTo: roomBookings[0]!.bookTo,
    id: roomBookings[0]!.id,
    roomId: roomBookings[0]!.roomId,
    state: 'ACCEPTED',
    userId: users[0]!.id,
  });
});

test('Should resolve room booking that owns another user as authenticated group admin', async () => {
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

  const roomBooking = await caller.room.booking.resolve({
    roomBookingId: roomBookings[0]!.id,
    accept: true,
  });

  expect(roomBooking).toMatchObject({
    bookFrom: roomBookings[0]!.bookFrom,
    bookTo: roomBookings[0]!.bookTo,
    id: roomBookings[0]!.id,
    roomId: roomBookings[0]!.roomId,
    state: 'ACCEPTED',
    userId: users[0]!.id,
  });
});

test('Should resolve room booking that owns another user as authenticated superior group admin level 1', async () => {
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

  const roomBooking = await caller.room.booking.resolve({
    roomBookingId: roomBookings[0]!.id,
    accept: true,
  });

  expect(roomBooking).toMatchObject({
    bookFrom: roomBookings[0]!.bookFrom,
    bookTo: roomBookings[0]!.bookTo,
    id: roomBookings[0]!.id,
    roomId: roomBookings[0]!.roomId,
    state: 'ACCEPTED',
    userId: users[0]!.id,
  });
});

test('Should resolve room booking that owns another user as authenticated superior group admin level 2', async () => {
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

  const roomBooking = await caller.room.booking.resolve({
    roomBookingId: roomBookings[0]!.id,
    accept: true,
  });

  expect(roomBooking).toMatchObject({
    bookFrom: roomBookings[0]!.bookFrom,
    bookTo: roomBookings[0]!.bookTo,
    id: roomBookings[0]!.id,
    roomId: roomBookings[0]!.roomId,
    state: 'ACCEPTED',
    userId: users[0]!.id,
  });
});

test('Should resolve room booking that owns another user as authenticated superior group admin level 2 but with 1 iteration', async () => {
  const {
    users,
    rooms,
    roomBookings,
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

  const roomBooking = await caller.room.booking.resolve({
    roomBookingId: roomBookings[0]!.id,
    accept: true,
  });

  expect(roomBooking).toMatchObject({
    bookFrom: roomBookings[0]!.bookFrom,
    bookTo: roomBookings[0]!.bookTo,
    id: roomBookings[0]!.id,
    roomId: roomBookings[0]!.roomId,
    state: 'ACCEPTED',
    userId: users[0]!.id,
  });
});

test('Should not resolve room booking that owns another user as authenticated room user', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await prisma.roomOnUser.create({
    data: {
      userId: users[1]!.id,
      roomId: rooms[0]!.id,
    },
  });

  await expect(() =>
    caller.room.booking.resolve({
      roomBookingId: roomBookings[0]!.id,
      accept: true,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should not resolve room booking that owns another user as authenticated group user', async () => {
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
    caller.room.booking.resolve({
      roomBookingId: roomBookings[0]!.id,
      accept: true,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should not resolve room booking that owns another user as authenticated superior group user level 1', async () => {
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
    caller.room.booking.resolve({
      roomBookingId: roomBookings[0]!.id,
      accept: true,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should not resolve room booking that owns another user as authenticated superior group user level 2', async () => {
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
    caller.room.booking.resolve({
      roomBookingId: roomBookings[0]!.id,
      accept: true,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should not resolve room booking that owns another user as authenticated superior group user level 2 but with 1 iteration', async () => {
  const {
    users,
    rooms,
    roomBookings,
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
    caller.room.booking.resolve({
      roomBookingId: roomBookings[0]!.id,
      accept: true,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});

test('Should resolve room booking as authenticated admin, other bookings on the same room should be REJECTED', async () => {
  const { users, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  // simulate booking date overlapping
  const newOverlappingRoomBooking = await prisma.roomBooking.create({
    data: {
      roomId: roomBookings[0]!.roomId,
      userId: roomBookings[0]!.userId,
      bookFrom: new Date(roomBookings[0]!.bookFrom.getTime() + 1),
      bookTo: new Date(roomBookings[0]!.bookTo.getTime() + 1),
    },
  });

  const roomBooking = await caller.room.booking.resolve({
    roomBookingId: roomBookings[0]!.id,
    accept: true,
  });

  expect(roomBooking).toMatchObject({
    bookFrom: roomBookings[0]!.bookFrom,
    bookTo: roomBookings[0]!.bookTo,
    id: roomBookings[0]!.id,
    roomId: roomBookings[0]!.roomId,
    state: 'ACCEPTED',
    userId: users[0]!.id,
  });

  const roomBookingsResponse = await caller.room.booking.list({
    roomId: roomBookings[0]!.roomId,
  });

  const expectedReponse = [
    {
      id: roomBookings[0]!.id,
      state: 'ACCEPTED',
    },
    {
      id: roomBookings[1]!.id,
      state: 'DECLINED',
    },
    {
      id: newOverlappingRoomBooking.id,
      state: 'DECLINED',
    },
  ];

  expect(roomBookingsResponse[0]).toMatchObject(
    expectedReponse.find(
      (expectingRoomBooking) =>
        expectingRoomBooking.id === roomBookingsResponse[0]!.id
    )!
  );

  expect(roomBookingsResponse[1]).toMatchObject(
    expectedReponse.find(
      (expectingRoomBooking) =>
        expectingRoomBooking.id === roomBookingsResponse[1]!.id
    )!
  );

  expect(roomBookingsResponse[2]).toMatchObject(
    expectedReponse.find(
      (expectingRoomBooking) =>
        expectingRoomBooking.id === roomBookingsResponse[2]!.id
    )!
  );
});
