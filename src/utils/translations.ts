import { Dictionary } from '@/types';

const errorMessages: Dictionary = {
  Required: 'zadejte %s',
  'Invalid email': 'zadejte platný email',
  'Passwords do not match': 'hesla se neshodují',
  'String must contain at least 4 character(s)':
    '%s musí obsahovat alespoň 4 znaky',
  'String must contain at least 1 character(s)': 'vyberte %s',
  'Expected date, received null': 'zadejte datum a čas',
  'End date must be after start date': 'časy musí následovat po sobě',
  'Start date must not be in the past': 'čas nesmí být v minulosti',
};

const defaultErrorMessage = 'něco se pokazilo';

const errorKeyTranslations: Dictionary = {
  password: 'heslo',
  confirmPassword: 'heslo znovu',
  name: 'název',
  userId: 'uživatele',
};

const translateErrorKey = (key: string) => {
  return errorKeyTranslations[key] || key;
};

export const translateError = (key: string, value: string) => {
  const translation = errorMessages[value] || defaultErrorMessage;
  return translation.replace('%s', translateErrorKey(key));
};

export const getVisitorDeclension = (count: number) => {
  if (count === 1) {
    return 'návštěvník';
  }
  if (count > 1 && count < 5) {
    return 'návštěvníci';
  }
  return 'návštěvníků';
};
