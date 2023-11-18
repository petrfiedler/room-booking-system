import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { ContentSection } from '@/components/ContentSection';
import { Button } from '@/components/Button';
import { BiTrash, BiPencil } from 'react-icons/bi';
import { useSession } from 'next-auth/react';

const Group = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const groupId = router.query.group as string;
  const groupQuery = api.group.get.useQuery(
    { id: groupId },
    { enabled: !!groupId }
  );

  const deleteGroupMutation = api.group.delete.useMutation({
    onSuccess: () => router.push('/groups'),
  });

  const updateGroupMutation = api.group.update.useMutation();

  return (
    <Main
      isLoading={groupQuery.status === 'loading'}
      error={
        groupQuery.failureReason?.data?.httpStatus ||
        (!groupQuery.data && groupQuery.status !== 'loading' ? 500 : undefined)
      }
      title={groupQuery.data ? groupQuery.data.name : 'Skupina'}
    >
      {groupQuery.data && (
        <>
          <h1>{groupQuery.data.name}</h1>
          {session?.user?.isAdministrator && (
            <ContentSection appearance="buttons">
              <Button appearance="secondary" href={`/groups/${groupId}/delete`}>
                <BiTrash />
                Odstranit skupinu
              </Button>
              <Button href={`/groups/${groupId}/update`}>
                <BiPencil />
                Upravit skupinu
              </Button>
            </ContentSection>
          )}
          <ContentSection>{JSON.stringify(groupQuery.data)}</ContentSection>
          <ContentSection appearance="buttons">
            <Button
              onClick={() => {
                deleteGroupMutation.mutate({
                  id: groupId,
                });
              }}
            >
              Delete group
            </Button>

            <Button
              onClick={() => {
                updateGroupMutation.mutate({
                  id: groupId,
                  name: 'Updated name',
                });
              }}
            >
              update group name
            </Button>

            <Button
              onClick={() => {
                updateGroupMutation.mutate({
                  id: groupId,
                  groupChildren: [
                    ...(groupQuery.data?.groupChildren ?? []),
                    { id: 'clovc9jj4003fz3bhyz6cxw97' },
                  ],
                });
              }}
            >
              add child
            </Button>

            <Button
              onClick={() => {
                updateGroupMutation.mutate({
                  id: groupId,
                  groupChildren: (groupQuery.data?.groupChildren ?? []).filter(
                    (group) => group.id !== 'clovc9jj4003fz3bhyz6cxw97'
                  ),
                });
              }}
            >
              remove child
            </Button>

            <Button
              onClick={() => {
                updateGroupMutation.mutate({
                  id: groupId,
                  users: [
                    ...(groupQuery.data?.users ?? []),
                    {
                      userId: 'clou6f6wb0009z3ck3k8wu62m',
                    },
                  ],
                });
              }}
            >
              add user
            </Button>

            <Button
              onClick={() => {
                updateGroupMutation.mutate({
                  id: groupId,
                  users: (groupQuery.data?.users ?? []).map((user) => ({
                    ...user,
                    isAdministrator:
                      user.userId === 'clou6f6wb0009z3ck3k8wu62m'
                        ? true
                        : user.isAdministrator,
                  })),
                });
              }}
            >
              promote to admin user
            </Button>

            <Button
              onClick={() => {
                updateGroupMutation.mutate({
                  id: groupId,
                  users: (groupQuery.data?.users ?? []).map((user) => ({
                    ...user,
                    isAdministrator:
                      user.userId === 'clou6f6wb0009z3ck3k8wu62m'
                        ? false
                        : user.isAdministrator,
                  })),
                });
              }}
            >
              down to pleb user
            </Button>

            <Button
              onClick={() => {
                updateGroupMutation.mutate({
                  id: groupId,
                  users: [
                    ...(groupQuery.data?.users ?? []).filter(
                      (user) => user.userId !== 'clou6f6wb0009z3ck3k8wu62m'
                    ),
                  ],
                });
              }}
            >
              remove user
            </Button>

            <Button
              onClick={() => {
                updateGroupMutation.mutate({
                  id: groupId,
                  rooms: [
                    ...(groupQuery.data?.rooms ?? []),
                    {
                      id: 'clov99j4s0007z3bhp0tsm9ns',
                    },
                  ],
                });
              }}
            >
              add room
            </Button>

            <Button
              onClick={() => {
                updateGroupMutation.mutate({
                  id: groupId,
                  rooms: [...(groupQuery.data?.rooms ?? [])].filter(
                    (room) => room.id !== 'clov99j4s0007z3bhp0tsm9ns'
                  ),
                });
              }}
            >
              remove room
            </Button>
          </ContentSection>
        </>
      )}
    </Main>
  );
};

export default Group;
