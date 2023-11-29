import { NextApiRequest, NextApiResponse } from 'next';
import { appRouter } from '../api/root';
import { prisma } from '../prisma';
import { User } from '@prisma/client';

export const createTrpcTestCaller = (user?: User) => {
  const caller = appRouter.createCaller({
    prisma: prisma,
    test: true,
    req: {} as NextApiRequest,
    res: {} as NextApiResponse,
    session: user
      ? {
          expires: new Date(
            new Date().setFullYear(new Date().getFullYear() + 1)
          ).toISOString(),
          user: user,
        }
      : null,
  });

  return caller;
};
