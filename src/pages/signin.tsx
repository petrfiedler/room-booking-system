import Head from 'next/head';
import styles from './index.module.css';
import { Button } from '@/components/Button';
import { signIn, useSession } from 'next-auth/react';
import { Formik } from 'formik';
import { TextField } from '@/components/TextField';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { credentialsSignInSchema } from '@/validation';
import { requireNotAuth } from '@/acl/requireNotAuth';

export const getServerSideProps = requireNotAuth({
  redirect: '/',
});

const SignIn = () => {
  const { data: session } = useSession();

  console.log(session);

  return (
    <main className={styles.main}>
      <Formik
        initialValues={{
          email: '',
          password: '',
        }}
        validationSchema={toFormikValidationSchema(credentialsSignInSchema)}
        onSubmit={async (values) => signIn('credentials-signin', values)}
      >
        {({ handleSubmit, isSubmitting, isValid, values }) => (
          <form onSubmit={handleSubmit}>
            <TextField type="email" name="email" />
            <TextField type="password" name="password" />

            <div id="test">
              isValid: {isValid ? 'true' : 'false'}
              values: {JSON.stringify(values)}
            </div>

            <Button type="submit" disabled={isSubmitting || !isValid}>
              Submit
            </Button>
          </form>
        )}
      </Formik>
    </main>
  );
};

export default SignIn;
