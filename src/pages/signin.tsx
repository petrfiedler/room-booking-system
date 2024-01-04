import { signIn } from 'next-auth/react';
import { FormikProvider, useFormik, Form, FormikErrors } from 'formik';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { ContentSection } from '@/components/ContentSection';
import { ErrorMessage } from '@/components/ErrorMessage';
import { Main } from '@/components/Main';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { credentialsSignInSchema } from '@/validation';
import { requireNotAuth } from '@/acl/requireNotAuth';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { BiLogoGithub } from 'react-icons/bi';
import { DivisionBar } from '@/components/DivisionBar';
import { useEffect } from 'react';
import { handleInputErrors } from '@/utils/handleInputErrors';

export const getServerSideProps = requireNotAuth({
  redirect: '/',
});

const SignIn = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: toFormikValidationSchema(credentialsSignInSchema),
    initialErrors: { email: 'Required' },

    onSubmit: async (values) => {
      const res = await signIn('credentials-signin', {
        ...values,
        redirect: false,
      });

      if (!res?.ok) {
        setErrorMessage('Špatné přihlašovací údaje');
        return;
      }

      router.push('/');
    },
  });

  useEffect(() => {
    formik.validateForm();
  }, [formik.values]);

  return (
    <Main appearance="highlight" title="Přihlášení">
      <ContentSection appearance="form">
        <h1>Přihlášení</h1>
        <p>
          Nemáte ještě účet? <Link href="/signup">Zaregistrujte se</Link>
        </p>

        <Button onClick={() => signIn('github')} appearance="github">
          <BiLogoGithub /> Přihlásit se přes GitHub
        </Button>

        <DivisionBar>nebo</DivisionBar>

        <FormikProvider value={formik}>
          <Form>
            <TextField
              type="email"
              name="email"
              label="Email"
              autoComplete="email"
            />
            <TextField
              type="password"
              name="password"
              label="Heslo"
              autoComplete="current-password"
            />

            <ErrorMessage message={errorMessage} />

            <Button
              type="submit"
              loading={formik.isSubmitting}
              disabled={!formik.isValid}
              onClick={() => handleInputErrors(formik.errors, setErrorMessage)}
            >
              Přihlásit se
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default SignIn;
