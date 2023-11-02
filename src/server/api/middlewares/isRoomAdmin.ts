import { TRPCError } from '@trpc/server';
import { isAuthed } from './isAuthed';

export const isRoomAdmin = isAuthed.unstable_pipe(async ({ ctx, next }) => {
  const roomOnUser = await ctx.prisma.roomOnUser.findFirst({
    where: {
      user: {
        id: ctx.session.user.id,
      },
    },
  });

  ctx.prisma.roomOnGroup.findFirst({});

  if (!roomOnUser?.isAdministrator)
    throw new TRPCError({ code: 'UNAUTHORIZED' });

  return next({ ctx });
});
