import styles from './RoomUserList.module.css';
import { api } from '@/utils/api';
import { RoomUserListItem } from '@/components/RoomUserListItem';

type RoomUserListProps = {
  roomId: string;
};

export const RoomUserList = ({ roomId }: RoomUserListProps) => {
  const roomQuery = api.room.get.useQuery({ roomId }, { enabled: false });

  return (
    <>
      <ul>
        {roomQuery.data?.users.map((user) => (
          <RoomUserListItem key={user.id} user={user} />
        ))}
      </ul>
      {roomQuery.data?.users.length === 0 && (
        <section className={styles.noUsers}>
          žádní uživatelé nepatří do této místnosti
        </section>
      )}
    </>
  );
};
