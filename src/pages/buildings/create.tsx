import { Button } from '@/components/Button';
import { Formik, FormikErrors } from 'formik';
import { TextField } from '@/components/TextField';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { createRoomSchema } from '@/validation';
import Head from 'next/head';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';

// TODO: requireAdmin?

const CreateRoom = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const createBuildingMutation = api.building.create.useMutation();
  const router = useRouter();

  const handleInputErrors = (
    errors: FormikErrors<{
      name: string;
    }>
  ) => {
    if (errors?.name === 'Required') {
      setErrorMessage('Zadejte název místnosti');
    } else if (errors?.name) {
      setErrorMessage('Název místnosti je moc krátký');
    }
  };

  return (
    <Main appearance="highlight">
      <Head>
        <title>Vytvořit místnost</title>
      </Head>
      <ContentSection appearance="form">
        <h1>Vytvořit místnost</h1>

        <Formik
          initialValues={{ name: '', isPublic: false }}
          validationSchema={toFormikValidationSchema(createRoomSchema)}
          validateOnMount={true}
          onSubmit={(values, { setSubmitting }) =>
            createBuildingMutation.mutate(
              { ...values },
              {
                onSuccess: (data) =>
                  router.push(`/buildings/${data.id}/rooms/create`),
                onError: () => {
                  setErrorMessage('Něco se pokazilo');
                  setSubmitting(false);
                },
              }
            )
          }
        >
          {({ handleSubmit, isSubmitting, isValid, errors }) => (
            <form onSubmit={handleSubmit}>
              <TextField type="text" name="name" label="Název budovy" />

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

export default CreateRoom;
