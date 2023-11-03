import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import Head from 'next/head';
import { api } from '@/utils/api';
import Error from 'next/error';
import { Loading } from '@/components/Loading';

const Group = () => {
  const router = useRouter();
  const id = router.query.id as string;
  const groupQuery = api.group.get.useQuery(
    { id: id },
    {
      enabled: !!id,
    }
  );

  if (!groupQuery.data) {
    if (groupQuery.failureCount && groupQuery.failureReason?.data?.httpStatus)
      return <Error statusCode={groupQuery.failureReason.data.httpStatus} />;
    else if (groupQuery.status === 'loading')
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
        <title>{groupQuery.data.name}</title>
      </Head>
      <Main>
        <h1>{groupQuery.data.name}</h1>
        {JSON.stringify(groupQuery.data)}
      </Main>
    </>
  );
};

export default Group;
