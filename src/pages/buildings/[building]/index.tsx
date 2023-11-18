import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { RoomList } from '@/components/RoomList';
import { Button } from '@/components/Button';
import { useSession } from 'next-auth/react';
import { BiTrash, BiPencil } from 'react-icons/bi';
import { ContentSection } from '@/components/ContentSection';

const Building = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const buildingId = router.query.building as string;

  const buildingQuery = api.building.get.useQuery(
    { id: buildingId },
    { enabled: !!buildingId }
  );

  const deleteBuildingMutation = api.building.delete.useMutation({
    onSuccess: () => router.push('/buildings'),
  });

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
          <header>
            <h1>{buildingQuery.data.name}</h1>

            {session?.user?.isAdministrator && (
              <ContentSection appearance="buttons">
                <Button
                  appearance="secondary"
                  href={`/buildings/${buildingId}/delete`}
                >
                  <BiTrash />
                  Odstranit budovu
                </Button>
                <Button href={`/buildings/${buildingId}/update`}>
                  <BiPencil />
                  Upravit budovu
                </Button>
              </ContentSection>
            )}
          </header>
          <ContentSection appearance="bare">
            <RoomList buildingId={buildingId} />
          </ContentSection>

          <ContentSection appearance="buttons">
            <Button
              onClick={() => {
                deleteBuildingMutation.mutate({
                  id: buildingId,
                });
              }}
            >
              Smazat budovu
            </Button>
          </ContentSection>
        </>
      )}
    </Main>
  );
};

export default Building;
