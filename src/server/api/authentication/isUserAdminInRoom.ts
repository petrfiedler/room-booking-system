import { prisma } from '@/server/prisma';
import { Room, User } from '@prisma/client';
import { isUserAdminOfGroup } from './isUserAdminOfGroup';

export const isUserAdminInRoom = async ({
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

  if (roomOnUser?.isAdministrator) return true;

  const roomGroup = await prisma.group.findFirst({
    where: {
      rooms: {
        some: {
          id: room.id,
        },
      },
    },
  });

  if (!roomGroup) return false;

  const isUserAdministratorOfRoomGroup = await isUserAdminOfGroup({
    group: roomGroup,
    user: user,
  });

  return isUserAdministratorOfRoomGroup;
};
