import styles from './UserInfo.module.css';
import { api } from '@/utils/api';
import { ProfilePicture } from '../ProfilePicture';

type UserInfoProps = {
  userId: string;
};

export const UserInfo = ({ userId }: UserInfoProps) => {
  const userQuery = api.user.get.useQuery({ userId }, { enabled: !!userId });

  return (
    <ul className={styles.userInfo}>
      <li>
        <ProfilePicture userId={userQuery.data?.id} />
      </li>
      <li>{userQuery.data?.name || userQuery.data?.email}</li>
    </ul>
  );
};
