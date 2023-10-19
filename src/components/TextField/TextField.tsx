import styles from "./TextField.module.css";
import { useField } from "formik";

export type TextFieldProps = {
    name: string;
    type?: "text" | "email" | "password";
    label?: string;
};

export const TextField = ({ name, type = "text", label }: TextFieldProps) => {
    const [field, _meta, helpers] = useField<string>(name);

    return (
        <>
            {label && <label htmlFor={name}>{label}</label>}
            <input
                type={type}
                value={field.value}
                onChange={(event) => helpers.setValue(event.target.value)}
                className={styles.textField}
                id={name}
            />
        </>
    );
};
