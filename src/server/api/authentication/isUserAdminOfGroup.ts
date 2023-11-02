import { prisma } from '@/server/prisma';
import { Group, User } from '@prisma/client';

export const isUserAdminOfGroup = async ({
  group,
  user,
}: {
  group: Pick<Group, 'id'>;
  user: Pick<User, 'id' | 'isAdministrator'>;
}) => {
  if (user.isAdministrator) return true;

  const groupOnUser = await prisma.groupOnUser.findFirst({
    where: {
      groupId: group.id,
      userId: user.id,
    },
  });

  return !!groupOnUser?.isAdministrator;
};
