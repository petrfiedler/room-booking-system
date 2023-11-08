import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import Head from 'next/head';
import { api } from '@/utils/api';
import Error from 'next/error';
import { Loading } from '@/components/Loading';

const Building = () => {
  const router = useRouter();
  const buildingId = router.query.building as string;

  const buildingQuery = api.building.get.useQuery(
    { id: buildingId },
    {
      enabled: !!buildingId,
    }
  );

  if (!buildingQuery.data) {
    if (
      buildingQuery.failureCount &&
      buildingQuery.failureReason?.data?.httpStatus
    )
      return <Error statusCode={buildingQuery.failureReason.data.httpStatus} />;
    else if (buildingQuery.status === 'loading')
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
        <title>{buildingQuery.data.name}</title>
      </Head>
      <Main>
        <h1>{buildingQuery.data.name}</h1>
        {JSON.stringify(buildingQuery.data)}
      </Main>
    </>
  );
};

export default Building;
