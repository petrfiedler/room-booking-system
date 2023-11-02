import { prisma } from '@/server/prisma';
import { User, Group } from '@prisma/client';

export const isUserAdminOfGroupsRecursion = async ({
  groups,
  user,
}: {
  groups: Pick<Group, 'id' | 'parentGroupId'>[];
  user: Pick<User, 'id' | 'isAdministrator'>;
}): Promise<boolean> => {
  if (user.isAdministrator) return true;

  const result = await prisma.group.findFirst({
    where: {
      id: {
        in: groups.map((group) => group.id),
      },
      users: {
        some: {
          userId: user.id,
          isAdministrator: true,
        },
      },
    },
  });

  if (result) return true;

  const parentsGroupId = groups
    .map((group) => group.parentGroupId)
    .filter((parentGroupId): parentGroupId is string => parentGroupId !== null);

  if (parentsGroupId.length === 0) return false;

  const parentGroups = await prisma.group.findMany({
    where: {
      id: {
        in: parentsGroupId,
      },
    },
  });

  return isUserAdminOfGroupsRecursion({ user, groups: parentGroups });
};
