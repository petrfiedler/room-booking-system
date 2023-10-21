import Head from 'next/head';
import styles from './signin.module.css';
import { signIn } from 'next-auth/react';
import { Formik, FormikErrors } from 'formik';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { ContentSection } from '@/components/ContentSection';
import { ErrorMessage } from '@/components/ErrorMessage';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { credentialsSignInSchema } from '@/validation';
import { requireNotAuth } from '@/acl/requireNotAuth';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { BiLogoGithub } from 'react-icons/bi';
import { DivisionBar } from '@/components/DivisionBar';

export const getServerSideProps = requireNotAuth({
  redirect: '/',
});

const SignIn = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const handleInputErrors = (
    errors: FormikErrors<{
      email: string;
      password: string;
    }>
  ) => {
    if (errors?.email === 'Required') {
      setErrorMessage('Zadejte email');
    } else if (errors?.email === 'Invalid email') {
      setErrorMessage('Zadejte platný email');
    } else if (errors?.password === 'Required') {
      setErrorMessage('Zadejte heslo');
    }
  };

  return (
    <main className={styles.main}>
      <Head>
        <title>Přihlášení</title>
      </Head>
      <ContentSection appearance="form">
        <h1>Přihlášení</h1>
        <p>
          Nemáte ještě účet? <Link href="/signup">Zaregistrujte se</Link>
        </p>

        <Button onClick={() => signIn('github')} appearance="github">
          <BiLogoGithub /> Přihlásit se přes GitHub
        </Button>

        <DivisionBar>nebo</DivisionBar>

        <Formik
          initialValues={{
            email: '',
            password: '',
          }}
          validationSchema={toFormikValidationSchema(credentialsSignInSchema)}
          onSubmit={async (values) => {
            const res = await signIn('credentials-signin', {
              ...values,
              redirect: false,
            });

            if (!res?.ok) {
              setErrorMessage('Špatné přihlašovací údaje');
              return;
            }

            router.push('/');
          }}
        >
          {({ handleSubmit, isSubmitting, isValid, errors }) => (
            <form onSubmit={handleSubmit}>
              <TextField type="email" name="email" label="Email" />
              <TextField type="password" name="password" label="Heslo" />

              <ErrorMessage message={errorMessage} />

              <Button
                type="submit"
                disabled={isSubmitting || !isValid}
                onClick={() => handleInputErrors(errors)}
              >
                Přihlásit se
              </Button>
            </form>
          )}
        </Formik>
      </ContentSection>
    </main>
  );
};

export default SignIn;
