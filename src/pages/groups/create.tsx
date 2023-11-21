import { Button } from '@/components/Button';
import { Form, useFormik, FormikProvider, FormikErrors } from 'formik';
import { TextField } from '@/components/TextField';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { createGroupSchema } from '@/validation';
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

const CreateGroup = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const groupListQuery = api.group.list.useQuery({});
  const groupOptions = groupListQuery.data?.map((group) => ({
    label: group.name,
    value: group.id,
  }));

  const createGroupMutation = api.group.create.useMutation({
    onSuccess: (data) => router.push(`/groups/${data.id}`),
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    initialValues: { name: '', isPublic: false },
    validationSchema: toFormikValidationSchema(createGroupSchema),
    validateOnMount: true,
    onSubmit: (values) => createGroupMutation.mutate({ ...values }),
  });

  return (
    <Main
      appearance="highlight"
      title="Vytvořit skupinu"
      isLoading={groupListQuery.isFetching || formik.isSubmitting}
    >
      <ContentSection appearance="form">
        <h1>Vytvořit skupinu</h1>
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
              Vytvořit
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default CreateGroup;
