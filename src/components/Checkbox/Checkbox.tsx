import styles from './Checkbox.module.css';
import { useField } from 'formik';

type CheckboxProps = {
  name: string;
  label?: string;
};

export const Checkbox = ({ name, label }: CheckboxProps) => {
  const [field, meta, helpers] = useField<boolean>(name);
  console.log(field);
  return (
    <label className={styles.checkbox}>
      <input
        type="checkbox"
        name={name}
        checked={field.value}
        onChange={field.onChange}
        onBlur={field.onBlur}
      />
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};
