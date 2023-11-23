import classNames from 'classnames';
import styles from './Main.module.css';
import { ChildrenProps } from '@/types';
import { Loading } from '@/components/Loading';
import { Error } from '@/components/Error';
import Head from 'next/head';
import { SideNav } from '@/components/SideNav';
import { TopBar } from '@/components/TopBar';
import { SideNavProvider } from '@/contexts/SideNavContext';

type MainProps = {
  title: string;
  error?: number;
  isLoading?: boolean;
  appearance?: 'default' | 'highlight';
} & ChildrenProps;

export const Main = ({
  title,
  appearance = 'default',
  ...props
}: MainProps) => (
  <>
    <Head>
      <title>{title}</title>
    </Head>
    <main className={styles.main}>
      <SideNavProvider>
        <TopBar />
        <SideNav />
      </SideNavProvider>
      <article
        className={classNames(styles.content, {
          [styles.highlight!]:
            appearance === 'highlight' || props.error || props.isLoading,
        })}
      >
        <Wrapper {...props} />
      </article>
    </main>
  </>
);

type WrapperProps = { error?: number; isLoading?: boolean } & ChildrenProps;

const Wrapper = ({ error, isLoading, children }: WrapperProps) => {
  if (isLoading) return <Loading appearance="main" />;
  if (error) return <Error code={error} />;
  return children;
};
