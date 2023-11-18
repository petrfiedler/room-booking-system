import styles from './Select.module.css';
import { useField } from 'formik';
import { useId } from 'react';
import ReactSelect from 'react-select';

type SelectProps = {
  options?: { value: string | null | undefined; label: string }[];
  label: string;
  name: string;
  required?: boolean;
};

export const Select = ({ options, label, name, required }: SelectProps) => {
  const [field, _meta, helpers] = useField<string | null | undefined>(name);
  const selectId = useId();

  const parsedOptions = [
    ...(options ?? []),
    ...(required
      ? []
      : [
          {
            label: 'Žádná hodnota',
            value: null,
          },
        ]),
  ];

  return (
    <>
      <label htmlFor={selectId}>{label}</label>
      <ReactSelect
        className={styles.select}
        defaultValue={parsedOptions?.find((option) => option.value === null)}
        value={parsedOptions?.find((option) => option.value === field.value)}
        onChange={(singleValue) => helpers.setValue(singleValue?.value)}
        id={selectId}
        options={parsedOptions}
      />
    </>
  );
};
