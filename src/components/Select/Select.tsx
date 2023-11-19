import styles from './Select.module.css';
import { useField } from 'formik';
import { useId } from 'react';
import ReactSelect, { ThemeConfig } from 'react-select';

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

  const themeConfig: ThemeConfig = (theme) => ({
    ...theme,
    colors: {
      ...theme.colors,
      primary25: '#eff0f7',
      primary: '#45496a',
    },
  });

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
        theme={themeConfig}
        loadingMessage={() => 'Načítám...'}
        noOptionsMessage={() => 'Žádné možnosti'}
      />
    </>
  );
};
