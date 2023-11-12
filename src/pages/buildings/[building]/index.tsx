import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import Head from 'next/head';
import { api } from '@/utils/api';
import Error from 'next/error';
import { Loading } from '@/components/Loading';
import { ContentSection } from '@/components/ContentSection';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/Button';
import { BiSolidPlusCircle, BiBuilding } from 'react-icons/bi';
import { Cards } from '@/components/Cards';
import { Card } from '@/components/Card';
import { useEffect } from 'react';

const Building = () => {
  const router = useRouter();
  const buildingId = router.query.building as string;
  const buildingQuery = api.building.get.useQuery(
    { id: buildingId },
    { enabled: !!buildingId }
  );
  const roomListQuery = api.room.list.useQuery({
    building: buildingId,
  });

  const deleteBuildingMutation = api.building.delete.useMutation({
    onSuccess: () => router.push('/buildings'),
  });

  const { data: session } = useSession();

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

          <ContentSection appearance="bare">
            {/* TODO: make this it's own component */}
            {session?.user?.isAdministrator && (
              <ContentSection appearance="bare">
                <Button href={`/buildings/${buildingId}/rooms/create`}>
                  <BiSolidPlusCircle />
                  Vytvořit místnost
                </Button>
              </ContentSection>
            )}
            <Cards emptyMessage="Nebyly nalezeny žádné místnosti.">
              {roomListQuery.data?.map((room) => (
                <Card
                  key={room.id}
                  href={`/buildings/${buildingId}/rooms/${room.id}`}
                >
                  <h2>{room.name}</h2>
                </Card>
              ))}
            </Cards>
          </ContentSection>

          <button
            onClick={() => {
              deleteBuildingMutation.mutate({
                id: buildingId,
              });
            }}
          >
            Smazat budovu
          </button>
        </>
      )}
    </Main>
  );
};

export default Building;
