import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import Head from 'next/head';
import { api } from '@/utils/api';
import Error from 'next/error';

const Room = () => {
  const router = useRouter();
  const id = router.query.id as string;
  const roomQuery = api.room.get.useQuery({ id: id });
  if (!roomQuery.data) {
    return <Error statusCode={404} />;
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
