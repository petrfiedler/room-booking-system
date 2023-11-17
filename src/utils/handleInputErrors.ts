import { translateError } from '@/utils/translations';
import { Dictionary } from '@/types';
import { Dispatch, SetStateAction } from 'react';

export const handleInputErrors = (
  errors: Dictionary,
  setter: Dispatch<SetStateAction<string>>
) => {
  let errorSet = false;
  Object.keys(errors).forEach((key) => {
    const value = errors[key];
    if (!value || errorSet) return;
    setter(translateError(key, value));
    errorSet = true;
  });
};
