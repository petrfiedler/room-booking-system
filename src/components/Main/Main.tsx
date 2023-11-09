import classNames from 'classnames';
import styles from './Main.module.css';
import { ChildrenProps } from '@/types';
import { Loading } from '@/components/Loading';
import { Error } from '@/components/Error';
import Head from 'next/head';

type MainProps = {
  title: string;
  error?: number;
  isLoading?: boolean;
  appearance?: 'default' | 'highlight';
} & ChildrenProps;

export const Main = ({
  title,
  error,
  isLoading,
  appearance = 'default',
  children,
}: MainProps) => {
  return (
    <main
      className={classNames(styles.main, {
        [styles.highlight!]: appearance === 'highlight' || error || isLoading,
      })}
    >
      <Head>
        <title>{title}</title>
      </Head>
      {error ? (
        <Error code={error} />
      ) : isLoading ? (
        <Loading appearance="main" />
      ) : (
        children
      )}
    </main>
  );
};
