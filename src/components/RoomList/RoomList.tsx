import styles from './RoomList.module.css';
import { Card } from '../Card/Card';
import { Cards } from '../Cards/Cards';
import { ContentSection } from '../ContentSection/ContentSection';
import { Button } from '../Button/Button';
import { BiSolidPlusCircle } from 'react-icons/bi';
import { api } from '../../utils/api';
import { useSession } from 'next-auth/react';

type RoomListProps = {
  buildingId: string;
};

export const RoomList = ({ buildingId }: RoomListProps) => {
  const { data: session } = useSession();
  const roomListQuery = api.room.list.useQuery({
    building: buildingId,
  });
  return (
    <>
      {session?.user?.isAdministrator && (
        <ContentSection appearance="bare">
          <Button href={`/buildings/${buildingId}/rooms/create`}>
            <BiSolidPlusCircle />
            Vytvořit místnost
          </Button>
        </ContentSection>
      )}
      <ContentSection
        appearance="bare"
        isLoading={roomListQuery.status === 'loading'}
      >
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
    </>
  );
};
