import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import Head from 'next/head';
import { api } from '@/utils/api';
import Error from 'next/error';
import { Loading } from '@/components/Loading';

const Room = () => {
  const router = useRouter();
  // const buildingId = router.query.building as string;
  const roomId = router.query.room as string;

  const roomQuery = api.room.get.useQuery(
    { id: roomId },
    {
      enabled: !!roomId,
    }
  );

  if (!roomQuery.data) {
    if (roomQuery.failureCount && roomQuery.failureReason?.data?.httpStatus)
      return <Error statusCode={roomQuery.failureReason.data.httpStatus} />;
    else if (roomQuery.status === 'loading')
      return (
        <Main>
          <Loading />
        </Main>
      );
    else return <Error statusCode={500} />;
  }

  return (
    <>
      <Head>
        <title>{roomQuery.data.name}</title>
      </Head>
      <Main>
        <h1>{roomQuery.data.name}</h1>
        {JSON.stringify(roomQuery.data)}
      </Main>
    </>
  );
};

export default Room;
