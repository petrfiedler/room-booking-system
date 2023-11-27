import { Group } from '@prisma/client';
import { prisma } from '../prisma';
import { getInferiorGroups } from './getInferiorGroups';

export type GetInferiousRoomsArgs = {
  userId: string;
  groups: Pick<Group, 'id' | 'parentGroupId'>[];
};

export const getInferiorRooms = async ({
  userId,
  groups,
}: GetInferiousRoomsArgs) => {
  const userGroups = await prisma.group.findMany({
    where: {
      users: {
        some: {
          userId: userId,
        },
      },
    },
  });

  const userRooms = await prisma.room.findMany({
    where: {
      users: {
        some: {
          userId: userId,
        },
      },
    },
  });

  const inferiorGroups = userGroups.reduce(
    (acc, userGroup) => [
      ...acc,
      ...getInferiorGroups({
        groupId: userGroup.id,
        groups,
      }),
    ],
    [] as string[]
  );

  const inferiorRooms = await prisma.room.findMany({
    where: {
      groupId: {
        in: inferiorGroups,
      },
    },
    select: {
      id: true,
    },
  });

  return [
    ...new Set(
      [...userRooms, ...inferiorRooms].map((inferiorRoom) => inferiorRoom.id)
    ),
  ];
};
