import styles from './ProfilePicture.module.css';
import { api } from '@/utils/api';
import { BiUserCircle } from 'react-icons/bi';

type ProfilePictureProps = {
  userId: string | undefined;
};

export const ProfilePicture = ({ userId }: ProfilePictureProps) => {
  const userQuery = api.user.get.useQuery(
    { userId: userId! },
    { enabled: !!userId }
  );

  return (
    <figure className={styles.profilePicture}>
      {userQuery?.data?.image ? (
        <img
          src={userQuery?.data?.image}
          alt={`obrázek uživatele ${
            userQuery?.data?.name || userQuery?.data?.email
          }`}
        />
      ) : (
        <BiUserCircle />
      )}
    </figure>
  );
};
