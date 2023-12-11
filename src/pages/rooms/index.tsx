import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { RoomList } from '@/components/RoomList';
import { Button } from '@/components/Button';
import { useSession } from 'next-auth/react';
import { BiTrash, BiPencil } from 'react-icons/bi';
import { ContentSection } from '@/components/ContentSection';
import { Cards } from '@/components/Cards';
import { RoomCard } from '@/components/RoomCard';

const Building = () => {
  const { data: session } = useSession();

  const roomQuery = api.room.list.useQuery({});

  return (
    <Main
      isLoading={roomQuery.isFetching}
      error={roomQuery.failureReason?.data?.httpStatus}
      title={'Místnosti'}
    >
      {roomQuery.data && (
        <>
          <header>
            <h1>Místnosti</h1>
          </header>
          <ContentSection appearance="bare">
            <Cards emptyMessage="Nebyly nalezeny žádné místnosti.">
              {roomQuery.data?.map((room) => (
                <RoomCard
                  key={room.id}
                  roomId={room.id}
                  showBuildingName={true}
                  showGroupName={true}
                />
              ))}
            </Cards>
          </ContentSection>
        </>
      )}
    </Main>
  );
};

export default Building;
