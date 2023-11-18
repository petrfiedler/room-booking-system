import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form, FormikErrors } from 'formik';
import { TextField } from '@/components/TextField';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { createBuildingSchema } from '@/validation';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { requireAdmin } from '@/acl/requireAdmin';
import { handleInputErrors } from '@/utils/handleInputErrors';

export const getServerSideProps = requireAdmin({});

const CreateBuilding = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();
  const createBuildingMutation = api.building.create.useMutation({
    onSuccess: (data) => router.push(`/buildings/${data.id}`),
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    initialValues: { name: '', isPublic: false },
    validationSchema: toFormikValidationSchema(createBuildingSchema),
    validateOnMount: true,
    onSubmit: (values) => createBuildingMutation.mutate(values),
  });

  return (
    <Main
      appearance="highlight"
      title="Vytvořit budovu"
      isLoading={formik.isSubmitting}
    >
      <ContentSection appearance="form">
        <h1>Vytvořit budovu</h1>

        <FormikProvider value={formik}>
          <Form>
            <TextField type="text" name="name" label="Název budovy" />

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

export default CreateBuilding;
