import { useId, useState } from 'react';
import styles from './DateTimeField.module.css';
import { useField } from 'formik';

export type DateTimeFieldProps = {
  name: string;
  label?: string;
};

export const DateTimeField = ({ name, label }: DateTimeFieldProps) => {
  const dateToString = (dateTime: Date | null) => {
    return dateTime?.toISOString().split(':').slice(0, 2).join(':');
  };

  const [field, _meta, helpers] = useField<Date | null>(name);
  const [date, setDate] = useState<string>(dateToString(field.value) ?? '');
  const dateTimeFieldId = useId();

  return (
    <>
      {label && <label htmlFor={dateTimeFieldId}>{label}</label>}
      <input
        type="datetime-local"
        id={dateTimeFieldId}
        className={styles.dateTimeField}
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          if (!e.target.validity.valid) return;

          helpers.setValue(new Date(e.target.value));
        }}
      />
    </>
  );
};
