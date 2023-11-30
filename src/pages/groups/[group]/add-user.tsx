import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form } from 'formik';
import { toFormikValidate } from 'zod-formik-adapter';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { requireAdmin } from '@/acl/requireAdmin';
import { handleInputErrors } from '@/utils/handleInputErrors';
import { Select } from '@/components/Select';
import { z } from 'zod';

export const getServerSideProps = requireAdmin({});

const AddUserToGroup = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();
  const groupId = router.query.group as string;

  const groupQuery = api.group.get.useQuery(
    { groupId },
    { enabled: !!groupId }
  );

  const userListQuery = api.user.list.useQuery({});
  const userOptions = userListQuery.data?.map((user) => ({
    value: user.id,
    label: user.name || user.email || user.id,
  }));

  const updateGroupMutation = api.group.update.useMutation({
    onSuccess: () => router.push(`/groups/${groupId}`),
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const validationSchema = z.object({
    userId: z.string().min(1),
  });

  const formik = useFormik({
    initialValues: { userId: '' },
    validate: toFormikValidate(validationSchema),
    validateOnMount: true,
    onSubmit: (values) =>
      updateGroupMutation.mutate({
        groupId,
        users: [
          ...(groupQuery.data?.users ?? []),
          {
            userId: values.userId,
          },
        ],
      }),
  });

  return (
    <Main
      appearance="highlight"
      title="Přidat uživatele do skupiny"
      isLoading={formik.isSubmitting}
    >
      <ContentSection appearance="form">
        <h1>Přidat uživatele do skupiny {groupQuery.data?.name}</h1>

        <FormikProvider value={formik}>
          <Form>
            <Select options={userOptions} name="userId" label="Uživatel" />

            <ErrorMessage message={errorMessage} />

            <Button
              type="submit"
              loading={formik.isSubmitting}
              disabled={!formik.isValid}
              onClick={() => handleInputErrors(formik.errors, setErrorMessage)}
            >
              Přidat
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default AddUserToGroup;
