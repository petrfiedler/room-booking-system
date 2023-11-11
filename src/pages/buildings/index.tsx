import { Card } from '@/components/Card';
import { Cards } from '@/components/Cards';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { Loading } from '@/components/Loading';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/Button';
import { ContentSection } from '@/components/ContentSection';
import { BiBuilding, BiSolidPlusCircle } from 'react-icons/bi';

const Buildings = () => {
  const { data: session } = useSession();
  const buildingListQuery = api.building.list.useQuery({}, { retry: false });
  return (
    <Main title="Budovy" isLoading={buildingListQuery.isLoading}>
      <h1>Budovy</h1>
      {session?.user?.isAdministrator && (
        <ContentSection appearance="bare">
          <Button href="/buildings/create">
            <BiSolidPlusCircle />
            Vytvořit budovu
          </Button>
        </ContentSection>
      )}
      <Cards emptyMessage="Nebyly nalezeny žádné budovy.">
        {buildingListQuery.data?.map((building) => (
          <Card key={building.id} href={`buildings/${building.id}`}>
            <h2>{building.name}</h2>
            <ul>
              <li>
                <BiBuilding /> budova A
              </li>
            </ul>
          </Card>
        ))}
      </Cards>
    </Main>
  );
};

export default Buildings;
