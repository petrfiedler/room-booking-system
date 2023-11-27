import { beforeEach, afterEach, expect, test } from 'vitest';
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

test('Should create room as as authenticated admin', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[0]);

  const building = await caller.building.create({
    name: 'Test',
  });

  const {
    id: _roomId,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...roomResponse
  } = await caller.room.create({
    name: 'Test',
    building: building.id,
  });

  expect(roomResponse).toStrictEqual({
    buildingId: building.id,
    groupId: null,
    isPublic: false,
    name: 'Test',
  });
});

test('Should not create new room if user is not administrator', async () => {
  const { users } = await createTestPrismaData();

  const caller = createTrpcTestCaller(users[1]);
  const adminCaller = createTrpcTestCaller(users[0]);

  const building = await adminCaller.building.create({
    name: 'Test',
  });

  await expect(() =>
    caller.room.create({
      name: 'Test',
      building: building.id,
    })
  ).rejects.toThrow(new TRPCError({ code: 'FORBIDDEN' }));
});
