import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { requireAdmin } from '@/acl/requireAdmin';
import { Cards } from '@/components/Cards';
import { Card } from '@/components/Card';
import { useRouter } from 'next/router';

export const getServerSideProps = requireAdmin({});

const Users = () => {
  const router = useRouter();
  const userId = router.query.user as string;
  const userQuery = api.user.get.useQuery({ userId }, { enabled: !!userId });

  return (
    <Main
      title={`Účty uživatele ${userQuery.data?.name ?? userQuery.data?.email}`}
      isLoading={userQuery.isFetching}
    >
      <h1>Účty uživatele {userQuery.data?.name ?? userQuery.data?.email}</h1>

      <Cards emptyMessage="Nebyly nalezeny žádné účty uživatele.">
        {userQuery.data?.accounts.map((account) => (
          <Card key={account.id}>
            <h2>{account.type}</h2>
            <h3>{account.provider}</h3>
          </Card>
        ))}
      </Cards>
    </Main>
  );
};

export default Users;
