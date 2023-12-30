import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { requireAdmin } from '@/acl/requireAdmin';
import { Cards } from '@/components/Cards';
import { Card } from '@/components/Card';
import { ProfilePicture } from '@/components/ProfilePicture';
import { Stack } from '@/components/Stack';
import { useSearch } from '@/components/Search/useSearch';

export const getServerSideProps = requireAdmin({});

const Users = () => {
  const { value, Search } = useSearch();

  const usersQuery = api.user.list.useQuery({
    name: value,
  });

  return (
    <Main title="Uživatelé">
      <h1>Uživatelé</h1>

      <Search />

      <Cards emptyMessage="Nebyly nalezeni žádní uživatelé.">
        {usersQuery.data?.map((user) => (
          <Card key={user.id} href={`users/${user.id}`}>
            <Stack justifyContent="space-between">
              <div>
                <h2>{user.name || user.email}</h2>
                <h3>{user.email}</h3>
              </div>

              <ProfilePicture userId={user.id} />
            </Stack>
          </Card>
        ))}
      </Cards>
    </Main>
  );
};

export default Users;
