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

test('Should get all room bookings of room as authenticated admin', async () => {
  const { users, rooms, roomBookings } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const roomsBookingsResponse = await caller.room.booking.list({
    roomId: rooms[0]!.id,
  });

  for (const roomBooking of roomsBookingsResponse) {
    expect(roomBooking).toMatchObject(
      roomBookings.find(
        (roomBookingTemplate) =>
          roomBookingTemplate.roomId === rooms[0]!.id &&
          roomBookingTemplate.id === roomBooking.id
      )!
    );
  }
});

test('Should not get room bookings even of public room as non authenticated', async () => {
  const { rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller();

  expect(rooms[3]!.isPublic).toBe(true);

  await expect(() =>
    caller.room.booking.list({
      roomId: rooms[3]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'UNAUTHORIZED' }));
});

test('Should get room booking user as group user', async () => {
  const { users, rooms, groups } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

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

  const roomBookings = await caller.room.booking.list({
    roomId: rooms[0]!.id,
  });

  expect(roomBookings).toMatchObject([
    {
      roomId: rooms[0]!.id,
      state: 'WAITING',
    },
    {
      roomId: rooms[0]!.id,
      state: 'WAITING',
    },
  ]);
});

test('Should get room bookings of another user of public room as authenticated', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const roomBookings = await caller.room.booking.list({
    roomId: rooms[3]!.id,
    userId: users[2]!.id,
  });

  expect(roomBookings).toMatchObject([
    {
      roomId: rooms[3]!.id,
      state: 'WAITING',
      userId: users[2]!.id,
    },
  ]);
});

test('Should not get room booking of another user of room that is out of scope', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.room.booking.list({
      roomId: rooms[0]!.id,
      userId: users[2]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});
