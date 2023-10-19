import Head from "next/head";
import styles from "./signin.module.css";
import { Button } from "@/components/Button";
import { signIn, useSession } from "next-auth/react";
import { Formik } from "formik";
import { TextField } from "@/components/TextField";
import { ContentSection } from "@/components/ContentSection";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { credentialsSignInSchema } from "@/validation";
import { requireNotAuth } from "@/acl/requireNotAuth";
import Link from "next/link";

export const getServerSideProps = requireNotAuth({
    redirect: "/",
});

const SignIn = () => {
    const { data: session } = useSession();

    console.log(session);

    // TODO: input validation

    return (
        <main className={styles.main}>
            <Head>
                <title>Přihlášení</title>
            </Head>
            <ContentSection appearance="form">
                <h1>Přihlášení</h1>
                <p>
                    Nemáte ještě účet?{" "}
                    <Link href="/signup">Zaregistrujte se</Link>
                </p>
                <Formik
                    initialValues={{
                        email: "",
                        password: "",
                    }}
                    validationSchema={toFormikValidationSchema(
                        credentialsSignInSchema
                    )}
                    onSubmit={async (values) =>
                        signIn("credentials-signin", values)
                    }>
                    {({ handleSubmit, isSubmitting, isValid, values }) => (
                        <form onSubmit={handleSubmit}>
                            <TextField
                                type="email"
                                name="email"
                                label="Email"
                            />
                            <TextField
                                type="password"
                                name="password"
                                label="Heslo"
                            />

                            <Button
                                type="submit"
                                disabled={isSubmitting || !isValid}>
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
