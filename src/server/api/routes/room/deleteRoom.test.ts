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

test('Should delete room as as authenticated admin', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const deletedRoom = await caller.room.delete({
    roomId: rooms[0]!.id,
  });

  expect(deletedRoom).toMatchObject(rooms[0]!);
});

test('Should not delete room if user is not administrator', async () => {
  const { users, rooms } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.room.delete({
      roomId: rooms[0]!.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});
