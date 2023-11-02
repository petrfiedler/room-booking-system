import { prisma } from '@/server/prisma';
import { Room, User } from '@prisma/client';
import { isUserAdminOfGroupsRecursion } from './isUserAdminOfGroupsRecursion';

export const isUserAdminOfRoom = async ({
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

  const groupsWithRoom = await prisma.roomOnGroup.findMany({
    where: {
      roomId: room.id,
    },
    include: {
      group: true,
    },
  });

  const isAdministratorPropagation = await isUserAdminOfGroupsRecursion({
    groups: groupsWithRoom.map((groupWithRoom) => groupWithRoom.group),
    user,
  });

  return isAdministratorPropagation;
};
