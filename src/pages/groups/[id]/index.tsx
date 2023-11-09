import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';

const Group = () => {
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
          {JSON.stringify(groupQuery.data)}
        </>
      )}
    </Main>
  );
};

export default Group;
