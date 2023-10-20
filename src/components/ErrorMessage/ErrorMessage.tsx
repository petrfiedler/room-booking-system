import styles from "./ErrorMessage.module.css";

type ErrorMessageProps = {
    message?: string;
};

export const ErrorMessage = ({ message }: ErrorMessageProps) => {
    return (
        <>
            {message && (
                <section className={styles.errorMessage}>{message}</section>
            )}
        </>
    );
};
