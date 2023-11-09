import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { RoomList } from '@/components/RoomList';
import { ContentSection } from '@/components/ContentSection';
import { Button } from '@/components/Button';
import { BiTrash } from 'react-icons/bi';
import { useSession } from 'next-auth/react';

const Building = () => {
  const { data: session } = useSession();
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
          {session?.user?.isAdministrator && (
            <ContentSection appearance="bare">
              <Button
                appearance="secondary"
                href={`/buildings/${buildingId}/delete`}
              >
                <BiTrash />
                Odstranit budovu
              </Button>
            </ContentSection>
          )}
          <RoomList buildingId={buildingId} />
        </>
      )}
    </Main>
  );
};

export default Building;
