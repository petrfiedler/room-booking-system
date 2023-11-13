import { Button } from '@/components/Button';
import { Formik } from 'formik';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { requireAdmin } from '@/acl/requireAdmin';

export const getServerSideProps = requireAdmin({});

const DeleteGroup = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const router = useRouter();
  const groupId = router.query.id as string;
  const groupQuery = api.group.get.useQuery(
    { id: groupId },
    { enabled: !!groupId }
  );

  const deleteGroupMutation = api.group.delete.useMutation();

  return (
    <Main
      appearance="highlight"
      title={`Odstranit skupinu ${groupQuery?.data?.name || ''}`}
      error={
        isFormSubmitting
          ? undefined
          : groupQuery.failureReason?.data?.httpStatus ||
            (!groupQuery.data &&
            groupQuery.status !== 'loading' &&
            !isFormSubmitting
              ? 500
              : undefined)
      }
    >
      <ContentSection appearance="form">
        <h1>Odstranit skupinu {groupQuery?.data?.name}?</h1>

        <Formik
          initialValues={{}}
          onSubmit={() => {
            deleteGroupMutation.mutate(
              { id: groupId },
              {
                onSuccess: () => router.push(`/groups`),
                onError: () => {
                  setErrorMessage('Něco se pokazilo');
                },
              }
            );
          }}
        >
          {({ handleSubmit, isSubmitting }) => {
            setIsFormSubmitting(isSubmitting);
            return (
              <form onSubmit={handleSubmit}>
                <ErrorMessage message={errorMessage} />

                <Button
                  appearance="secondary"
                  type="submit"
                  loading={isSubmitting}
                >
                  Ano, odstranit
                </Button>

                <Button
                  type="button"
                  onClick={() => {
                    router.push(`/groups/${groupId}`);
                  }}
                >
                  Ne, ponechat
                </Button>
              </form>
            );
          }}
        </Formik>
      </ContentSection>
    </Main>
  );
};

export default DeleteGroup;
