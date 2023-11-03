import { Card } from '@/components/Card';
import { Cards } from '@/components/Cards';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { Loading } from '@/components/Loading';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/Button';
import { ContentSection } from '@/components/ContentSection';
import { BiSolidPlusCircle } from 'react-icons/bi';
import Head from 'next/head';
import { requireAuth } from '@/acl/requireAuth';

export const getServerSideProps = requireAuth({
  redirect: '/signin',
});

const Groups = () => {
  const { data: session } = useSession();
  const groupListQuery = api.group.list.useQuery({});
  return (
    <>
      <Head>
        <title>Skupiny</title>
      </Head>
      <Main>
        <h1>Skupiny</h1>
        {session?.user?.isAdministrator && (
          <ContentSection appearance="bare">
            <Button href="/groups/create">
              <BiSolidPlusCircle />
              Vytvořit skupinu
            </Button>
          </ContentSection>
        )}
        {groupListQuery.isLoading ? (
          <Loading />
        ) : (
          <Cards emptyMessage="Nebyly nalezeny žádné skupiny.">
            {groupListQuery.data?.map((group) => (
              <Card key={group.id} href={`groups/${group.id}`}>
                <h2>{group.name}</h2>
              </Card>
            ))}
          </Cards>
        )}
      </Main>
    </>
  );
};

export default Groups;
