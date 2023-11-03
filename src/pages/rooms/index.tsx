import { Card } from '@/components/Card';
import { Cards } from '@/components/Cards';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { Loading } from '@/components/Loading';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/Button';
import { ContentSection } from '@/components/ContentSection';
import { BiBuilding, BiSolidPlusCircle } from 'react-icons/bi';

const Rooms = () => {
  const { data: session } = useSession();
  const roomListQuery = api.room.list.useQuery({});
  return (
    <Main>
      <h1>Místnosti</h1>
      {session?.user?.isAdministrator && (
        <ContentSection appearance="bare">
          <Button href="/rooms/create">
            <BiSolidPlusCircle />
            Vytvořit místnost
          </Button>
        </ContentSection>
      )}
      {roomListQuery.isLoading ? (
        <Loading />
      ) : (
        <Cards emptyMessage="Nebyly nalezeny žádné místnosti.">
          {roomListQuery.data?.map((room) => (
            <Card key={room.id} href={`rooms/${room.id}`}>
              <h2>{room.name}</h2>
              <ul>
                <li>
                  <BiBuilding /> budova A
                </li>
              </ul>
            </Card>
          ))}
        </Cards>
      )}
    </Main>
  );
};

export default Rooms;
