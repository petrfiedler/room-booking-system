import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { RoomList } from '@/components/RoomList';

const Building = () => {
  const router = useRouter();
  const buildingId = router.query.building as string;
  const buildingQuery = api.building.get.useQuery(
    { id: buildingId },
    { enabled: !!buildingId }
  );

  return (
    <Main
      isLoading={buildingQuery.status === 'loading'}
      error={
        buildingQuery.failureReason?.data?.httpStatus ||
        (!buildingQuery.data && buildingQuery.status !== 'loading'
          ? 500
          : undefined)
      }
      title={buildingQuery.data ? buildingQuery.data.name : 'Budova'}
    >
      {buildingQuery.data && (
        <>
          <h1>{buildingQuery.data.name}</h1>
          <RoomList buildingId={buildingId} />
        </>
      )}
    </Main>
  );
};

export default Building;
