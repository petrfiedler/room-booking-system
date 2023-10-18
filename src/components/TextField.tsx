import { useField } from 'formik';

export type TextFieldProps = {
  name: string;
  type?: 'text' | 'email' | 'password';
};

export const TextField = ({ name, type = 'text' }: TextFieldProps) => {
  const [field, _meta, helpers] = useField<string>(name);

  return (
    <div style={{ marginBottom: 10, padding: '1rem' }}>
      <input type={type} value={field.value} onChange={(event) => helpers.setValue(event.target.value)} />
    </div>
  );
};
