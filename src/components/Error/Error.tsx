import styles from './Error.module.css';
import { Button } from '@/components/Button';
import Head from 'next/head';

type ErrorProps = {
  code: number;
  message?: string;
};

export const Error = ({ code, message }: ErrorProps) => {
  const messages: Record<number, string> = {
    404: 'Stránka nenalezena',
    403: 'Nemáte oprávnění k zobrazení této stránky',
    401: 'Nejste přihlášeni',
  };
  const defaultMessage = 'Něco se pokazilo';

  message = message || messages[code] || defaultMessage;

  return (
    <>
      <Head>
        <title>{message}</title>
      </Head>
      <h1>{message}</h1>
      <Button href="/">Přejít na hlavní stránku</Button>
    </>
  );
};
