import styles from "./signup.module.css";
import { Button } from "@/components/Button";
import { useSession, signIn } from "next-auth/react";
import { Formik } from "formik";
import { TextField } from "@/components/TextField";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { credentialsSignUpSchema } from "@/validation";
import { requireNotAuth } from "@/acl/requireNotAuth";

export const getServerSideProps = requireNotAuth({
    redirect: "/",
});

const SignUp = () => {
    const { data: session } = useSession();

    console.log(session);

    return (
        <main className={styles.main}>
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
                {({ handleSubmit, isSubmitting, isValid }) => (
                    <form onSubmit={handleSubmit}>
                        <TextField type="email" name="email" />
                        <TextField type="password" name="password" />
                        <TextField type="password" name="confirmPassword" />

                        <Button
                            type="submit"
                            disabled={isSubmitting || !isValid}>
                            Submit
                        </Button>
                    </form>
                )}
            </Formik>
        </main>
    );
};

export default SignUp;
