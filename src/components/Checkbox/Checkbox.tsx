import styles from './Checkbox.module.css';
import { useField } from 'formik';
import { BiCheck } from 'react-icons/bi';
import classNames from 'classnames';

type CheckboxProps = {
  name: string;
  label?: string;
};

export const Checkbox = ({ name, label }: CheckboxProps) => {
  const [field, meta, helpers] = useField<boolean>(name);
  return (
    <label className={styles.checkbox}>
      <input
        type="checkbox"
        name={name}
        checked={field.value}
        onChange={field.onChange}
        onBlur={field.onBlur}
      />
      <span
        className={classNames(styles.checkmark, field.value && styles.checked)}
      >
        <BiCheck />
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};
