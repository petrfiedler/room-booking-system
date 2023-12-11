import { prisma } from '../../prisma';
import { beforeEach, afterEach, expect, test } from 'vitest';
import { createTrpcTestCaller } from '../../utils/createTrpcTestCaller';
import { TRPCError } from '@trpc/server';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';
import buildings from '@/pages/buildings';
import rooms from '@/pages/buildings/[building]/rooms';
import axios from 'axios';
import { env } from 'process';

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
      "accounts": [],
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

test('Should get user by rest api', async () => {
  const { users } = await createTestPrismaData();

  const response = await axios.get(
    `http://localhost:3000/api/user/${users[0]!.id}`,
    {
      headers: {
        Authorization: `Bearer ${env.TEST_TOKEN}`,
      },
    }
  );

  expect(response.data).toMatchObject({
    email: 'email@email.com',
    emailVerified: null,
    id: users[0]!.id,
    image: null,
    isAdministrator: true,
    name: null,
    password: 'password',
  });
});
