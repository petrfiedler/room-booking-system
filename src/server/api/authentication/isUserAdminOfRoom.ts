import { prisma } from '@/server/prisma';
import { Room, User } from '@prisma/client';
import { isUserAdmin } from './isUserAdministrator';

export const isUserAdminOfRoom = async ({
  room,
  user,
}: {
  room: Pick<Room, 'id'>;
  user: Pick<User, 'id'>;
}) => {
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
            isAdministrator: true,
          },
        },
      },
    },
  });

  const isSuperUser = await isUserAdmin({ user });

  return !!roomOnUser?.isAdministrator || !!roomOnGroup || isSuperUser;
};
