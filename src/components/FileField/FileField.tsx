import { useField } from 'formik';
import { ReactNode, useId } from 'react';
import Dropzone from 'react-dropzone';
import { BiUpload } from 'react-icons/bi';
import Styles from './FileField.module.css';
import { fileToBase64 } from 'file64';

export type FileFieldProps = {
  name: string;
  label?: ReactNode;
};

export const FileField = ({ name, label }: FileFieldProps) => {
  const fileFieldId = useId();
  const [_field, _meta, helpers] = useField<string>(name);

  return (
    <section>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <label htmlFor={fileFieldId}>{label}</label>
      </div>

      <Dropzone
        onDrop={async (acceptedFiles) => {
          if (!acceptedFiles[0]) return;
          const base64 = await fileToBase64(acceptedFiles[0] as Blob);
          helpers.setValue(base64);
        }}
        multiple={false}
        accept={{
          'image/png': ['.png'],
          'image/jpg': ['.jpg'],
          'image/jpeg': ['.jpeg'],
        }}
      >
        {({ getRootProps, getInputProps }) => (
          <section {...getRootProps()} className={Styles.fileField}>
            <input id={fileFieldId} {...getInputProps()} />
            <div className={Styles.wrapper}>
              <BiUpload />
              <p className={Styles.description}>
                <span style={{ fontWeight: 600 }}>Klikni</span> nebo přetáhni
                obrázek
              </p>
            </div>
          </section>
        )}
      </Dropzone>
    </section>
  );
};
