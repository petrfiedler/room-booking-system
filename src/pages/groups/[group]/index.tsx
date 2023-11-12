import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';

const Group = () => {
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
          {JSON.stringify(groupQuery.data)}
        </>
      )}

      <button
        onClick={() => {
          deleteGroupMutation.mutate({
            id: groupId,
          });
        }}
      >
        Delete group
      </button>

      <button
        onClick={() => {
          updateGroupMutation.mutate({
            id: groupId,
            name: 'Updated name',
          });
        }}
      >
        update group name
      </button>

      <button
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
      </button>

      <button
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
      </button>

      <button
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
      </button>

      <button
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
      </button>

      <button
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
      </button>

      <button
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
      </button>

      <button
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
      </button>

      <button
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
      </button>
    </Main>
  );
};

export default Group;
