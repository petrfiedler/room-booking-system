import { NextPageContext } from 'next';
import { Main } from '@/components/Main';

interface ErrorPageProps {
  statusCode?: number;
}

const ErrorPage = ({ statusCode = 500 }: ErrorPageProps) => {
  const messages: Record<number, string> = {
    404: 'Stránka nenalezena',
    403: 'Nemáte oprávnění pro zobrazení této stránky',
    401: 'Nejste přihlášeni',
    500: 'Něco se pokazilo',
  };

  const errorMessage = messages[statusCode];

  return (
    <Main appearance="highlight">
      <h1>{statusCode}</h1>
      <p>{errorMessage}</p>
    </Main>
  );
};

ErrorPage.getInitialProps = ({ res, err }: NextPageContext) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 500;

  return { statusCode };
};

export default ErrorPage;
