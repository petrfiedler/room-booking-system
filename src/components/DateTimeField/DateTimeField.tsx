import { useEffect, useId, useState } from 'react';
import styles from './DateTimeField.module.css';
import { useField } from 'formik';

export type DateTimeFieldProps = {
  name: string;
  label?: string;
};

export const DateTimeField = ({ name, label }: DateTimeFieldProps) => {
  const [field, _meta, helpers] = useField<Date | null | undefined>(name);
  const [date, setDate] = useState<string | null>(dateToString(field.value));
  const dateTimeFieldId = useId();

  useEffect(() => {
    if (date !== null) return;
    setDate(dateToString(field.value));
  }, [field.value]);

  return (
    <>
      {label && <label htmlFor={dateTimeFieldId}>{label}</label>}
      <input
        type="datetime-local"
        id={dateTimeFieldId}
        className={styles.dateTimeField}
        value={date ?? ''}
        onChange={(e) => {
          setDate(e.target.value);
          if (!e.target.validity.valid) return;

          const date = new Date(e.target.value);
          const dateWithTimezone = new Date(date.getTime() + 60 * 60 * 1000);

          helpers.setValue(dateWithTimezone);
        }}
      />
    </>
  );
};

const dateToString = (dateTime: Date | null | undefined) => {
  if (!dateTime) return null;

  return dateTime.toISOString().slice(0, 16);
};
