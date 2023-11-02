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

  const roomOnGroup = await prisma.roomOnGroup.findFirst({
    where: {
      roomId: room.id,
      group: {
        users: {
          some: {
            id: user.id,
          },
        },
      },
    },
  });

  return !!roomOnUser || !!roomOnGroup;
};
