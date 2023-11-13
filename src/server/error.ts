import { Prisma } from '@prisma/client';
import { TRPCError } from '@trpc/server';

export const errorMap: Partial<
  Record<Prisma.PrismaClientKnownRequestError['code'], TRPCError['code']>
> = {
  P2001: 'NOT_FOUND',
  P2025: 'NOT_FOUND',
};

export const prismaTrpcErrorMapper = (error: unknown) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code in errorMap)
      throw new TRPCError({
        code: errorMap[error.code] as TRPCError['code'],
        message: error.message,
      });

    // rethrow the error
    throw error;
  }

  // rethrow the error
  throw error;
};
