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

  return (
    <Main
      isLoading={roomQuery.status === 'loading'}
      error={
        roomQuery.failureReason?.data?.httpStatus ||
        (!roomQuery.data && roomQuery.status !== 'loading' ? 500 : undefined)
      }
      title={roomQuery.data ? roomQuery.data.name : 'Místnost'}
    >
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
