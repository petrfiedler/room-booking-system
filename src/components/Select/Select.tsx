import styles from './Select.module.css';
import { useField } from 'formik';

type SelectProps = {
  options: { id: string; name: string }[] | undefined;
  label: string;
  name: string;
  required?: boolean;
};

export const Select = ({
  options,
  label,
  name,
  required = false,
}: SelectProps) => {
  const [field, meta, helpers] = useField<string>(name);
  return (
    options && (
      <>
        <label htmlFor={name}>{label}</label>
        <select id={name} className={styles.select} {...field}>
          {!required && <option value={undefined}></option>}
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
      </>
    )
  );
};
