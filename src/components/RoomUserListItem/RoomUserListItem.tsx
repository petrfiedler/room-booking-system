import styles from './RoomUserListItem.module.css';
import { inferRouterOutputs } from '@trpc/server';
import { type AppRouter } from '@/server/api/root';
import { UserInfo } from '@/components/UserInfo';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/Button';
import { api } from '@/utils/api';
import { useRouter } from 'next/router';
import { BiTrash, BiCrown, BiX } from 'react-icons/bi';

type RoomUserListItemProps = {
  user: inferRouterOutputs<AppRouter>['room']['get']['users'][number];
};

export const RoomUserListItem = ({ user }: RoomUserListItemProps) => {
  const { data: session } = useSession();

  const router = useRouter();
  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery({ roomId }, { enabled: false });

  const updateRoomMutation = api.room.update.useMutation();

  const removeUserFromRoom = () => {
    roomQuery.data &&
      updateRoomMutation.mutate({
        roomId,
        users: [
          ...(roomQuery.data.users ?? []).filter(
            (userIter) => userIter.userId !== user.userId
          ),
        ],
      });
  };

  const toggleAdministrator = () => {
    roomQuery.data &&
      updateRoomMutation.mutate({
        roomId,
        users: (roomQuery.data.users ?? []).map((userIter) => ({
          ...userIter,
          isAdministrator:
            userIter.userId === user.userId ? !userIter.isAdministrator : false,
        })),
      });
  };

  return (
    <li className={styles.listItem}>
      <section>
        <UserInfo userId={user.userId} />
      </section>
      {user.isAdministrator && (
        <section className={styles.administrator}>
          <BiCrown />
          správce
        </section>
      )}
      {session?.user?.isAdministrator && (
        <section className={styles.buttons}>
          <Button onClick={toggleAdministrator}>
            {user.isAdministrator ? (
              <>
                <BiX />
                zrušit roli správce
              </>
            ) : (
              <>
                <BiCrown />
                označit jako správce
              </>
            )}
          </Button>
          <Button appearance="secondary" onClick={removeUserFromRoom}>
            <BiTrash /> odebrat z místnosti
          </Button>
        </section>
      )}
    </li>
  );
};
