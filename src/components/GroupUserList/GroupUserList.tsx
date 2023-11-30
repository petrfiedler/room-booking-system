import styles from './GroupUserList.module.css';
import { api } from '@/utils/api';
import { GroupUserListItem } from '@/components/GroupUserListItem';

type GroupUserListProps = {
  groupId: string;
};

export const GroupUserList = ({ groupId }: GroupUserListProps) => {
  const groupQuery = api.group.get.useQuery({ groupId }, { enabled: false });

  return (
    <>
      <ul>
        {groupQuery.data?.users.map((user) => (
          <GroupUserListItem key={user.id} user={user} />
        ))}
      </ul>
      {groupQuery.data?.users.length === 0 && (
        <section className={styles.noUsers}>
          žádní uživatelé nepatří do této skupiny
        </section>
      )}
    </>
  );
};
