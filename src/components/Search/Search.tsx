import { forwardRef, useId, useState } from 'react';
import styles from './Search.module.css';
import { useDebouncedCallback } from 'use-debounce';

export type TextFieldProps = {
  initialValue?: string;
  label?: string;
  onChange?: (value: string) => void;
};

export const Search = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ initialValue = '', label, onChange }, ref) => {
    const [value, setValue] = useState(initialValue);
    const id = useId();

    const debounced = useDebouncedCallback((value: string) => {
      onChange?.(value);
    }, 250);

    return (
      <>
        {label && <label htmlFor={id}>{label}</label>}
        <input
          id={id}
          ref={ref}
          type="search"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            debounced(e.target.value);
          }}
          className={styles.search}
        />
      </>
    );
  }
);
