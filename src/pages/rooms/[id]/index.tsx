import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';

const Room = () => {
  const router = useRouter();
  const id = router.query.id as string;
  const roomQuery = api.room.get.useQuery({ id: id }, { enabled: !!id });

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
