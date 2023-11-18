import { Button } from '@/components/Button';
import { Form, useFormik, FormikProvider } from 'formik';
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
  const router = useRouter();
  const groupId = router.query.group as string;

  const groupQuery = api.group.get.useQuery(
    { id: groupId },
    { enabled: !!groupId }
  );

  const formik = useFormik({
    initialValues: {},
    onSubmit: () => deleteGroupMutation.mutate({ id: groupId }),
  });

  const deleteGroupMutation = api.group.delete.useMutation({
    onSuccess: () => router.push(`/groups`),
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  return (
    <Main
      appearance="highlight"
      isLoading={groupQuery.isFetching || formik.isSubmitting}
      title={`Odstranit skupinu ${groupQuery?.data?.name || ''}`}
      error={groupQuery.failureReason?.data?.httpStatus}
    >
      <ContentSection appearance="form">
        <h1>Odstranit skupinu {groupQuery?.data?.name}?</h1>

        <FormikProvider value={formik}>
          <Form>
            <ErrorMessage message={errorMessage} />

            <Button
              appearance="secondary"
              type="submit"
              loading={formik.isSubmitting}
            >
              Ano, odstranit
            </Button>

            <Button type="button" href={`/groups/${groupId}`}>
              Ne, ponechat
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default DeleteGroup;
