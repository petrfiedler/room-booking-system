import { TRPCError, initTRPC } from '@trpc/server';
import { type CreateNextContextOptions } from '@trpc/server/adapters/next';
import { type Session } from 'next-auth';
import superjson from 'superjson';
import { ZodError } from 'zod';
import { OpenApiMeta } from 'trpc-openapi';

import { getServerAuthSession } from '@/server/auth';
import { prisma } from '@/server/prisma';
import type { NextApiRequest, NextApiResponse } from 'next';
import { JWT, getToken } from 'next-auth/jwt';

type CreateContextOptions = {
  req: NextApiRequest;
  res: NextApiResponse;
  session: { user: JWT } | null;
};

export const createInnerTRPCContext = (opts: CreateContextOptions) => {
  return {
    req: opts.req,
    res: opts.res,
    session: opts.session,
    prisma,
    test: true,
  };
};

export const createTRPCContext = async (opts: CreateNextContextOptions) => {
  const { req, res } = opts;

  const token = await getToken({ req });

  return createInnerTRPCContext({
    req,
    res,
    session: token
      ? {
          user: token,
        }
      : null,
  });
};

const t = initTRPC
  .context<typeof createTRPCContext>()
  .meta<OpenApiMeta>()
  .create({
    transformer: superjson,
    errorFormatter({ shape, error }) {
      return {
        ...shape,
        data: {
          ...shape.data,
          zodError:
            error.cause instanceof ZodError ? error.cause.flatten() : null,
        },
      };
    },
  });

export const createTRPCRouter = t.router;
export const middleware = t.middleware;
export const procedure = t.procedure;
