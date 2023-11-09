import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { ContentSection } from '@/components/ContentSection';
import { Button } from '@/components/Button';
import { BiTrash } from 'react-icons/bi';
import { useSession } from 'next-auth/react';

const Room = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const buildingId = router.query.building as string;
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
          {session?.user?.isAdministrator && (
            <ContentSection appearance="bare">
              <Button
                appearance="secondary"
                href={`/buildings/${buildingId}/rooms/${roomId}/delete`}
              >
                <BiTrash />
                Odstranit místnost
              </Button>
            </ContentSection>
          )}
          {JSON.stringify(roomQuery.data)}
        </>
      )}
    </Main>
  );
};

export default Room;
