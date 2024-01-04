import { Button } from '@/components/Button';
import { signIn } from 'next-auth/react';
import { FormikProvider, useFormik, Form } from 'formik';
import { TextField } from '@/components/TextField';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { credentialsSignUpSchema } from '@/validation';
import { requireNotAuth } from '@/acl/requireNotAuth';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import Link from 'next/link';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { BiLogoGithub } from 'react-icons/bi';
import { DivisionBar } from '@/components/DivisionBar';
import { handleInputErrors } from '@/utils/handleInputErrors';

export const getServerSideProps = requireNotAuth({
  redirect: '/',
});

const SignUp = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: toFormikValidationSchema(credentialsSignUpSchema),
    initialErrors: { email: 'Required' },
    onSubmit: async (values) => {
      const res = await signIn('credentials-signup', {
        ...values,
        redirect: false,
      });

      if (!res?.ok) {
        setErrorMessage('Účet s tímto emailem již existuje');
        return;
      }

      router.push('/');
    },
  });

  return (
    <Main appearance="highlight" title="Registrace">
      <ContentSection appearance="form">
        <h1>Registrace</h1>
        <p>
          Již máte účet? <Link href="/signin">Přihlaste se</Link>
        </p>

        <Button onClick={() => signIn('github')} appearance="github">
          <BiLogoGithub /> Registrace přes GitHub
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
              autoComplete="new-password"
            />
            <TextField
              type="password"
              name="confirmPassword"
              label="Heslo znovu"
              autoComplete="new-password"
            />

            <ErrorMessage message={errorMessage} />

            <Button
              type="submit"
              disabled={!formik.isValid}
              loading={formik.isSubmitting}
              onClick={() => handleInputErrors(formik.errors, setErrorMessage)}
            >
              Zaregistrovat se
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default SignUp;
