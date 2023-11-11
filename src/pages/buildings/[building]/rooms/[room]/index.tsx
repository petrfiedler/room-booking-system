import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';

const Room = () => {
  const router = useRouter();
  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery(
    { id: roomId },
    { enabled: !!roomId }
  );

  const editRoomMutation = api.room.update.useMutation();
  const addUserToRoomMutation = api.room.user.add.useMutation();
  const removeUserFromRoomMutation = api.room.user.remove.useMutation();

  return (
    <Main
      isLoading={roomQuery.status === 'loading'}
      error={
        roomQuery.failureReason?.data?.httpStatus ||
        (!roomQuery.data && roomQuery.status !== 'loading' ? 500 : undefined)
      }
      title={roomQuery.data ? roomQuery.data.name : 'Místnost'}
    >
      <button
        onClick={() =>
          editRoomMutation.mutate({
            id: roomId,
            name: 'Test private',
            isPublic: false,
          })
        }
      >
        Edit to non-public
      </button>

      <button
        onClick={() =>
          editRoomMutation.mutate({
            id: roomId,
            name: 'Test public',
            isPublic: true,
          })
        }
      >
        Edit to public
      </button>

      <button
        onClick={() =>
          addUserToRoomMutation.mutate({
            roomId: roomId,
            userId: 'clou6f6wb0009z3ck3k8wu62m',
          })
        }
      >
        Add user to room
      </button>

      <button
        onClick={() =>
          removeUserFromRoomMutation.mutate({
            roomId: roomId,
            userId: 'clou6f6wb0009z3ck3k8wu62m',
          })
        }
      >
        Remove user to room
      </button>

      {roomQuery.data && (
        <>
          <h1>{roomQuery.data.name}</h1>
          {JSON.stringify(roomQuery.data)}
        </>
      )}
    </Main>
  );
};

export default Room;
