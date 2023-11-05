import { Button } from '@/components/Button';
import { Formik, FormikErrors } from 'formik';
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

export const getServerSideProps = requireAdmin({});

const CreateGroup = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const createGroupMutation = api.group.create.useMutation();
  const router = useRouter();

  const groupListQuery = api.group.list.useQuery({});
  const groupOptions = groupListQuery.data?.map((group) => ({
    name: group.name,
    id: group.id,
  }));

  const handleInputErrors = (
    errors: FormikErrors<{
      name: string;
    }>
  ) => {
    if (errors?.name === 'Required') {
      setErrorMessage('Zadejte název skupiny');
    } else if (errors?.name) {
      setErrorMessage('Název skupiny je moc krátký');
    }
  };

  return (
    <Main appearance="highlight" title="Vytvořit skupinu">
      <ContentSection appearance="form">
        <h1>Vytvořit skupinu</h1>

        <Formik
          initialValues={{ name: '', isPublic: false }}
          validationSchema={toFormikValidationSchema(createGroupSchema)}
          validateOnMount={true}
          onSubmit={(values, { setSubmitting }) =>
            createGroupMutation.mutate(
              { ...values },
              {
                onSuccess: (data) => router.push(`/groups/${data.id}`),
                onError: () => {
                  setErrorMessage('Něco se pokazilo');
                  setSubmitting(false);
                },
              }
            )
          }
        >
          {({ handleSubmit, isSubmitting, isValid, errors, values }) => (
            <form onSubmit={handleSubmit}>
              <TextField type="text" name="name" label="Název skupiny" />
              <Select
                options={groupOptions}
                name="parentGroupId"
                label="Je podskupinou"
              />

              <ErrorMessage message={errorMessage} />

              <Button
                type="submit"
                loading={isSubmitting}
                disabled={!isValid}
                onClick={() => handleInputErrors(errors)}
              >
                Vytvořit
              </Button>
            </form>
          )}
        </Formik>
      </ContentSection>
    </Main>
  );
};

export default CreateGroup;
