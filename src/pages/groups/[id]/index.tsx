import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { ContentSection } from '@/components/ContentSection';
import { Button } from '@/components/Button';
import { BiTrash } from 'react-icons/bi';
import { useSession } from 'next-auth/react';

const Group = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const id = router.query.id as string;
  const groupQuery = api.group.get.useQuery({ id: id }, { enabled: !!id });

  return (
    <Main
      isLoading={groupQuery.status === 'loading'}
      error={
        groupQuery.failureReason?.data?.httpStatus ||
        (!groupQuery.data && groupQuery.status !== 'loading' ? 500 : undefined)
      }
      title={groupQuery.data ? groupQuery.data.name : 'Skupina'}
    >
      {groupQuery.data && (
        <>
          <h1>{groupQuery.data.name}</h1>
          {session?.user?.isAdministrator && (
            <ContentSection appearance="bare">
              <Button appearance="secondary" href={`/groups/${id}/delete`}>
                <BiTrash />
                Odstranit skupinu
              </Button>
            </ContentSection>
          )}
          {JSON.stringify(groupQuery.data)}
        </>
      )}
    </Main>
  );
};

export default Group;
