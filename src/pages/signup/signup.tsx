import styles from "./signup.module.css";
import { Button } from "@/components/Button";
import { useSession, signIn } from "next-auth/react";
import { Formik, FormikErrors } from "formik";
import { TextField } from "@/components/TextField";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { credentialsSignUpSchema } from "@/validation";
import { requireNotAuth } from "@/acl/requireNotAuth";
import Head from "next/head";
import { ContentSection } from "@/components/ContentSection";
import Link from "next/link";
import { ErrorMessage } from "@/components/ErrorMessage";
import { useState } from "react";

export const getServerSideProps = requireNotAuth({
    redirect: "/",
});

const SignUp = () => {
    const [errorMessage, setErrorMessage] = useState("");

    const handleInputErrors = (
        errors: FormikErrors<{
            email: string;
            password: string;
            confirmPassword: string;
        }>
    ) => {
        if (errors?.email === "Required") {
            setErrorMessage("Zadejte email");
        } else if (errors?.email === "Invalid email") {
            setErrorMessage("Zadejte platný email");
        } else if (errors?.password === "Required") {
            setErrorMessage("Zadejte heslo");
        } else if (errors?.confirmPassword === "Required") {
            setErrorMessage("Zadejte heslo znovu");
        } else if (errors?.confirmPassword === "Passwords do not match") {
            setErrorMessage("Hesla se neshodují");
        }
    };

    return (
        <main className={styles.main}>
            <Head>
                <title>Registrace</title>
            </Head>
            <ContentSection appearance="form">
                <h1>Registrace</h1>
                <p>
                    Již máte účet? <Link href="/signin">Přihlašte se</Link>
                </p>
                <Formik
                    initialValues={{
                        email: "",
                        password: "",
                        confirmPassword: "",
                    }}
                    validationSchema={toFormikValidationSchema(
                        credentialsSignUpSchema
                    )}
                    onSubmit={async (values) =>
                        signIn("credentials-signup", values)
                    }>
                    {({ handleSubmit, isSubmitting, isValid, errors }) => (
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
                            <TextField
                                type="password"
                                name="confirmPassword"
                                label="Heslo znovu"
                            />

                            <ErrorMessage message={errorMessage} />

                            <Button
                                type="submit"
                                disabled={isSubmitting || !isValid}
                                onClick={() => handleInputErrors(errors)}>
                                Zaregistrovat se
                            </Button>
                        </form>
                    )}
                </Formik>
            </ContentSection>
        </main>
    );
};

export default SignUp;
