import { prisma } from '../../prisma';
import { beforeEach, afterEach, expect, test } from 'vitest';
import { createTrpcTestCaller } from '../../utils/createTrpcTestCaller';
import { TRPCError } from '@trpc/server';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';

afterEach(async () => {
  await prismaTestCallerCleanup();
});

test('Should get user as authenticated non admin', async () => {
  const { users } = await createTestPrismaData();

  const caller = createTrpcTestCaller(users[1]);

  const { id: _userId, ...userResponse } = await caller.user.get({
    userId: users[1]!.id,
  });

  expect(userResponse).toMatchInlineSnapshot(`
    {
      "email": "kek@email.com",
      "emailVerified": null,
      "image": null,
      "isAdministrator": false,
      "name": null,
      "password": "password",
    }
  `);
});

test('Should not get user that does not exists', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  await expect(() =>
    caller.user.get({
      userId: 'random id kek',
    })
  ).rejects.toThrow(
    new TRPCError({ code: 'NOT_FOUND', message: 'User not found.' })
  );
});
