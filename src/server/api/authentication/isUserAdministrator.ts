import { User } from '@prisma/client';

export const isUserAdministrator = ({
  user,
}: {
  user: Pick<User, 'id' | 'isAdministrator'>;
}) => {
  return user.isAdministrator;
};
