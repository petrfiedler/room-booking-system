import { prisma } from '@/server/prisma';
import { Group, User } from '@prisma/client';
import { isUserAdmin } from './isUserAdministrator';

export const isUserAdminOfGroup = async ({
  group,
  user,
}: {
  group: Pick<Group, 'id'>;
  user: Pick<User, 'id'>;
}) => {
  const groupOnUser = await prisma.groupOnUser.findFirst({
    where: {
      groupId: group.id,
      userId: user.id,
    },
  });

  const isSuperUser = await isUserAdmin({ user });

  return !!groupOnUser?.isAdministrator || isSuperUser;
};
