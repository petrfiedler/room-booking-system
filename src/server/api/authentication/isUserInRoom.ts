import { prisma } from '@/server/prisma';
import { Room, User } from '@prisma/client';

export const isUserInRoom = async ({
  room,
  user,
}: {
  room: Pick<Room, 'id'>;
  user: Pick<User, 'id' | 'isAdministrator'>;
}) => {
  if (user.isAdministrator) return true;

  const roomOnUser = await prisma.roomOnUser.findFirst({
    where: {
      roomId: room.id,
      userId: user.id,
    },
  });

  const group = await prisma.group.findFirst({
    where: {
      rooms: {
        some: {
          id: room.id,
        },
      },
      users: {
        some: {
          id: user.id,
        },
      },
    },
  });

  return !!roomOnUser || !!group;
};
