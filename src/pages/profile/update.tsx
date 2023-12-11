import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form } from 'formik';
import { TextField } from '@/components/TextField';
import { toFormikValidate } from 'zod-formik-adapter';
import { updateUserSchema } from '@/validation';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { api } from '@/utils/api';
import { requireAuth } from '@/acl/requireAuth';
import { useSession } from 'next-auth/react';
import { FileField } from '@/components/FileField';

export const getServerSideProps = requireAuth({
  redirect: '/signin',
});

const UpdateProfile = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const { data: session, update } = useSession();

  const updateUserMutation = api.user.update.useMutation({
    onSuccess: async (data) => {
      const session = await update({
        name: data.name,
        image: data.image,
      });

      console.log(session);
    },
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: session?.user.name ?? '',
      image: session?.user.image ?? '',
    },
    validate: toFormikValidate(updateUserSchema),
    validateOnMount: true,
    onSubmit: (values) => updateUserMutation.mutate(values),
  });

  return (
    <Main
      appearance="highlight"
      title="Upravit budovu"
      isLoading={updateUserMutation.isLoading}
      error={updateUserMutation.failureReason?.data?.httpStatus}
    >
      <ContentSection appearance="form">
        <h1>Upravit profil {session?.user?.name ?? session?.user.email}</h1>

        <FormikProvider value={formik}>
          <Form>
            <TextField type="text" name="name" label="Název profilu" />
            <FileField name="image" label="Obrázek" />

            <ErrorMessage message={errorMessage} />

            <Button
              type="submit"
              loading={updateUserMutation.isLoading}
              disabled={!formik.isValid}
            >
              Upravit
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default UpdateProfile;
