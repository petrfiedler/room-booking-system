import { prisma } from '@/server/prisma';
import { getInferiorGroups } from '@/server/utils/getInferiorGroups';
import { Room, User } from '@prisma/client';
import { TRPCError } from '@trpc/server';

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

  if (!roomDetails) throw new TRPCError({ code: 'NOT_FOUND' });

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
        },
      },
    },
  });

  if (userGroups.length === 0) return roomDetails.isPublic ? 'USER' : null;

  const allGroups = await prisma.group.findMany();

  const allInferiorUserGroups = userGroups.flatMap((userGroup) => {
    const inferiorGroups = getInferiorGroups({
      groupId: userGroup.id,
      groups: allGroups,
    });

    return [userGroup.id, ...inferiorGroups];
  });

  const groupWithRoomInInferiorGroupsCount = await prisma.group.count({
    where: {
      id: {
        in: allInferiorUserGroups,
      },
      rooms: {
        some: {
          id: room.id,
        },
      },
    },
  });

  if (groupWithRoomInInferiorGroupsCount === 0)
    return roomDetails.isPublic ? 'USER' : null;
  // if the inferior group with that room exists, find if the user is admin in some of his groups
  if (
    userGroups.some((userGroup) =>
      userGroup.users.some((user) => user.isAdministrator)
    )
  )
    return 'ADMINISTRATOR';

  return 'USER';
};
