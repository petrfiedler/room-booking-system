import { prisma } from '@/server/prisma';
import { User } from '@prisma/client';

export const isUserAdmin = async ({ user }: { user: Pick<User, 'id'> }) => {
  const selectedUser = await prisma.user.findUnique({
    where: {
      id: user.id,
    },
  });

  return selectedUser?.isAdministrator ?? false;
};
