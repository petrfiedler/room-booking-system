import { useEffect, useId } from 'react';
import styles from './TextField.module.css';
import { useField } from 'formik';

export type TextFieldProps = {
  name: string;
  type?: 'text' | 'email' | 'password' | 'hidden';
  label?: string;
  autoComplete?: string;
};

export const TextField = ({
  name,
  type = 'text',
  label,
  autoComplete,
}: TextFieldProps) => {
  const [field, meta, helpers] = useField<string>(name);
  const id = useId();

  useEffect(() => {
    const input = document.getElementById(id) as HTMLInputElement;

    if (input.value && !meta.touched && !meta.value) {
      helpers.setValue(input.value);
      helpers.setTouched(true);
    }
  }, []);

  return (
    <>
      {label && <label htmlFor={id}>{label}</label>}
      <input
        id={id}
        type={type}
        name={name}
        value={field.value}
        onBlur={field.onBlur}
        onChange={field.onChange}
        className={styles.textField}
        autoComplete={autoComplete}
      />
    </>
  );
};
