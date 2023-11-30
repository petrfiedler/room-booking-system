import styles from './GroupUserListItem.module.css';
import { inferRouterOutputs } from '@trpc/server';
import { type AppRouter } from '@/server/api/root';
import { UserInfo } from '@/components/UserInfo';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/Button';
import { api } from '@/utils/api';
import { useRouter } from 'next/router';
import { BiTrash, BiCrown, BiX } from 'react-icons/bi';

type GroupUserListItemProps = {
  user: inferRouterOutputs<AppRouter>['group']['get']['users'][number];
};

export const GroupUserListItem = ({ user }: GroupUserListItemProps) => {
  const { data: session } = useSession();

  const router = useRouter();
  const groupId = router.query.group as string;
  const groupQuery = api.group.get.useQuery({ groupId }, { enabled: false });

  const updateGroupMutation = api.group.update.useMutation();

  const removeUserFromGroup = () => {
    groupQuery.data &&
      updateGroupMutation.mutate({
        groupId,
        users: [
          ...(groupQuery.data.users ?? []).filter(
            (userIter) => userIter.userId !== user.userId
          ),
        ],
      });
  };

  const toggleAdministrator = () => {
    groupQuery.data &&
      updateGroupMutation.mutate({
        groupId,
        users: (groupQuery.data.users ?? []).map((userIter) => ({
          ...userIter,
          isAdministrator:
            userIter.userId === user.userId
              ? !userIter.isAdministrator
              : userIter.isAdministrator,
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
          <Button appearance="secondary" onClick={removeUserFromGroup}>
            <BiTrash /> odebrat ze skupiny
          </Button>
        </section>
      )}
    </li>
  );
};
