import { Button } from '@/components/Button';
import { Form, useFormik, FormikProvider } from 'formik';
import { TextField } from '@/components/TextField';
import { toFormikValidate } from 'zod-formik-adapter';
import { updateGroupSchema } from '@/validation';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { requireAdmin } from '@/acl/requireAdmin';
import { Select } from '@/components/Select';
import { handleInputErrors } from '@/utils/handleInputErrors';

export const getServerSideProps = requireAdmin({});

const UpdateGroup = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const groupId = router.query.group as string;

  const groupQuery = api.group.get.useQuery(
    { id: groupId },
    { enabled: !!groupId }
  );

  const groupListQuery = api.group.list.useQuery({});
  const groupOptions = groupListQuery.data?.map((group) => ({
    name: group.name,
    id: group.id,
  }));
  groupOptions?.splice(
    groupOptions.findIndex((group) => group.id === groupId),
    1
  );

  const updateGroupMutation = api.group.update.useMutation({
    onSuccess: (data) => router.push(`/groups/${data.id}`),
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    initialValues: {
      id: groupId,
      name: groupQuery.data?.name ?? undefined,
      parentGroupId: groupQuery.data?.parentGroupId ?? undefined,
    },
    enableReinitialize: true,
    validate: toFormikValidate(updateGroupSchema),
    validateOnMount: true,
    onSubmit: (values) =>
      updateGroupMutation.mutate({
        ...values,
        parentGroupId: values.parentGroupId || null,
      }),
  });

  return (
    <Main
      appearance="highlight"
      title="Upravit skupinu"
      isLoading={
        groupQuery.isFetching ||
        groupListQuery.isFetching ||
        formik.isSubmitting
      }
      error={
        groupQuery.failureReason?.data?.httpStatus ||
        groupListQuery.failureReason?.data?.httpStatus
      }
    >
      <ContentSection appearance="form">
        <h1>Upravit skupinu {groupQuery.data?.name}</h1>
        <FormikProvider value={formik}>
          <Form>
            <TextField type="text" name="name" label="Název skupiny" />
            <Select
              options={groupOptions}
              name="parentGroupId"
              label="Je podskupinou"
            />

            <ErrorMessage message={errorMessage} />

            <Button
              type="submit"
              loading={formik.isSubmitting}
              disabled={!formik.isValid}
              onClick={() => handleInputErrors(formik.errors, setErrorMessage)}
            >
              Upravit
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default UpdateGroup;
