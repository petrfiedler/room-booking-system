import { NextPageContext } from 'next';
import { Main } from '@/components/Main';

interface ErrorPageProps {
  statusCode: number;
}

const ErrorPage = ({ statusCode }: ErrorPageProps) => {
  return <Main title="error" error={statusCode}></Main>;
};

ErrorPage.getInitialProps = ({ res, err }: NextPageContext) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 500;

  return { statusCode };
};

export default ErrorPage;
