import { afterEach, expect, test } from 'vitest';
import { createTrpcTestCaller } from '@/server/utils/createTrpcTestCaller';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';

afterEach(async () => {
  await prismaTestCallerCleanup();
});

test('Should get all my room bookings', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const roomsBookingsResponse = await caller.user.me.room.bookings();

  expect(roomsBookingsResponse).toMatchObject([
    {
      state: 'WAITING',
      userId: users[0]!.id,
    },
  ]);
});

test('Should get all my room bookings as another user', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const roomsBookingsResponse = await caller.user.me.room.bookings();

  expect(roomsBookingsResponse).toMatchObject([
    {
      state: 'WAITING',
      userId: users[1]!.id,
    },
  ]);
});
