import { prisma } from '@/server/prisma';
import { getInferiorGroups } from '@/server/utils/getInferiorGroups';
import { Room, User } from '@prisma/client';

export type IsUserInRoomPermission = 'USER' | 'ADMINISTRATOR' | null;

export const isUserInRoom = async ({
  room,
  user,
}: {
  room: Pick<Room, 'id'>;
  user: Pick<User, 'id' | 'isAdministrator'>;
}): Promise<IsUserInRoomPermission> => {
  if (user.isAdministrator) return 'ADMINISTRATOR';

  const roomDetails = await prisma.room.findUnique({
    where: {
      id: room.id,
    },
  });

  const roomOnUser = await prisma.roomOnUser.findFirst({
    where: {
      roomId: room.id,
      userId: user.id,
    },
  });

  if (roomOnUser) return roomOnUser.isAdministrator ? 'ADMINISTRATOR' : 'USER';

  const userGroups = await prisma.group.findMany({
    where: {
      users: {
        some: {
          userId: user.id,
        },
      },
    },
    include: {
      users: {
        where: {
          userId: user.id,
          isAdministrator: true,
        },
      },
    },
  });

  if (userGroups.length === 0) return roomDetails?.isPublic ? 'USER' : null;

  const allGroups = await prisma.group.findMany();

  for (const userGroup of userGroups) {
    const inferiorGroups = getInferiorGroups({
      groupId: userGroup.id,
      groups: allGroups,
    });

    const groupWithRoomInInferiorGroups = await prisma.group.count({
      where: {
        id: {
          in: [...inferiorGroups, userGroup.id],
        },
        rooms: {
          some: {
            id: room.id,
          },
        },
      },
    });

    if (groupWithRoomInInferiorGroups === 0) continue;

    if (userGroup.users.length > 0) return 'ADMINISTRATOR';
    return 'USER';
  }

  return roomDetails?.isPublic ? 'USER' : null;
};
