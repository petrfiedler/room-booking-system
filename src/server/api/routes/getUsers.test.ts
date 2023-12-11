import { prisma } from '../../prisma';
import { afterEach, expect, test } from 'vitest';
import { createTrpcTestCaller } from '../../utils/createTrpcTestCaller';
import {
  createTestPrismaData,
  prismaTestCallerCleanup,
} from '@/server/utils/createTestPrismaData';

afterEach(async () => {
  await prismaTestCallerCleanup();
});

test('Should get all users as authenticated non admin', async () => {
  const { users } = await createTestPrismaData();
  const caller = createTrpcTestCaller(users[1]);

  const usersResponse = (await caller.user.list({})).map((user) => ({
    ...user,
    id: null,
  }));

  expect(usersResponse).toMatchInlineSnapshot(`
    [
      {
        "accounts": [],
        "email": "email@email.com",
        "emailVerified": null,
        "id": null,
        "image": null,
        "isAdministrator": true,
        "name": null,
      },
      {
        "accounts": [],
        "email": "kek@email.com",
        "emailVerified": null,
        "id": null,
        "image": null,
        "isAdministrator": false,
        "name": null,
      },
      {
        "accounts": [],
        "email": "lol@email.com",
        "emailVerified": null,
        "id": null,
        "image": null,
        "isAdministrator": false,
        "name": null,
      },
    ]
  `);
});

test('Should get all users as non authenticated', async () => {
  await createTestPrismaData();
  const caller = createTrpcTestCaller();

  const usersResponse = (await caller.user.list({})).map((user) => ({
    ...user,
    id: null,
  }));

  expect(usersResponse).toMatchInlineSnapshot(`
    [
      {
        "accounts": [],
        "email": "email@email.com",
        "emailVerified": null,
        "id": null,
        "image": null,
        "isAdministrator": true,
        "name": null,
      },
      {
        "accounts": [],
        "email": "kek@email.com",
        "emailVerified": null,
        "id": null,
        "image": null,
        "isAdministrator": false,
        "name": null,
      },
      {
        "accounts": [],
        "email": "lol@email.com",
        "emailVerified": null,
        "id": null,
        "image": null,
        "isAdministrator": false,
        "name": null,
      },
    ]
  `);
});
