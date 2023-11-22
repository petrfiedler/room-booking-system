import { prisma } from '@/server/prisma';
import { getSuperiorGroups } from '@/server/utils/getSuperiorGroups';
import { Group, User } from '@prisma/client';

export const isUserAdminOfGroup = async (options: {
  group: Pick<Group, 'id' | 'parentGroupId'>;
  user: Pick<User, 'id' | 'isAdministrator'>;
}) => {
  if (options.user.isAdministrator) return true;

  const allGroups = await prisma.group.findMany();

  const superiorGroups = getSuperiorGroups({
    groupId: options.group.id,
    groups: allGroups,
  });

  const isUserAdministratorOfSuperiorGroup = await prisma.groupOnUser.count({
    where: {
      groupId: {
        in: superiorGroups,
      },
      userId: options.user.id,
      isAdministrator: true,
    },
  });

  return isUserAdministratorOfSuperiorGroup > 0;
};
