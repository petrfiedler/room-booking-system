import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { ContentSection } from '@/components/ContentSection';
import { Button } from '@/components/Button';
import { BiTrash, BiPencil } from 'react-icons/bi';
import { useSession } from 'next-auth/react';
import { GroupUserList } from '@/components/GroupUserList';
import { BiPlusCircle } from 'react-icons/bi';
import Link from 'next/link';
import { GroupChildrenTree } from '@/components/GroupChildrenTree';
import { RoomCard } from '@/components/RoomCard';
import { Cards } from '@/components/Cards';
import { requireAuth } from '@/acl/requireAuth';

export const getServerSideProps = requireAuth({
  redirect: '/signin',
});

const Group = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const groupId = router.query.group as string;
  const groupQuery = api.group.get.useQuery(
    { groupId },
    { enabled: !!groupId }
  );

  const parentGroupId = groupQuery?.data?.parentGroupId;

  const parentGroupQuery = api.group.get.useQuery(
    { groupId: parentGroupId! },
    { enabled: !!parentGroupId }
  );

  return (
    <Main
      isLoading={groupQuery.isFetching}
      error={groupQuery.failureReason?.data?.httpStatus}
      title={groupQuery.data ? groupQuery.data.name : 'Skupina'}
    >
      {groupQuery.data && (
        <>
          <header>
            <h1>{groupQuery.data.name}</h1>

            {parentGroupQuery?.data && (
              <p>
                patří pod skupinu{' '}
                <Link href={`/groups/${parentGroupId}`}>
                  {parentGroupQuery.data.name}
                </Link>
              </p>
            )}

            {session?.user?.isAdministrator && (
              <ContentSection appearance="buttons">
                <Button
                  appearance="secondary"
                  href={`/groups/${groupId}/delete`}
                >
                  <BiTrash />
                  Odstranit skupinu
                </Button>
                <Button href={`/groups/${groupId}/update`}>
                  <BiPencil />
                  Upravit skupinu
                </Button>
              </ContentSection>
            )}
          </header>

          <ContentSection>
            <h2>Uživatelé skupiny</h2>
            {session?.user?.isAdministrator && (
              <Button href={`/groups/${groupId}/add-user`}>
                <BiPlusCircle />
                přidat uživatele
              </Button>
            )}
            <GroupUserList groupId={groupId} />
          </ContentSection>

          <ContentSection>
            <h2>Podskupiny</h2>
            <GroupChildrenTree />
          </ContentSection>

          <ContentSection appearance="bare">
            <h2>Místnosi skupiny</h2>
            <Cards emptyMessage="Skupina nemá žádné místnosti.">
              {groupQuery.data.rooms.map((room) => (
                <RoomCard
                  key={room.id}
                  roomId={room.id}
                  showBuildingName={true}
                />
              ))}
            </Cards>
          </ContentSection>
        </>
      )}
    </Main>
  );
};

export default Group;
