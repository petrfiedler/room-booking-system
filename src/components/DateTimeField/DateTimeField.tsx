import { useId } from 'react';
import styles from './DateTimeField.module.css';
import { useField } from 'formik';

export type DateTimeFieldProps = {
  name: string;
  label?: string;
};

export const DateTimeField = ({ name, label }: DateTimeFieldProps) => {
  const [field, meta, helpers] = useField<Date | null>(name);
  const dateTimeFieldId = useId();

  const dateToString = (dateTime: Date | null) => {
    return dateTime?.toISOString().split(':').slice(0, 2).join(':');
  };

  return (
    <>
      {label && <label htmlFor={dateTimeFieldId}>{label}</label>}
      <input
        type="datetime-local"
        id={dateTimeFieldId}
        className={styles.dateTimeField}
        value={dateToString(field.value)}
        onChange={(e) => helpers.setValue(e.target.valueAsDate)}
      />
    </>
  );
};
