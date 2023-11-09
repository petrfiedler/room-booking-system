import type { GetServerSideProps, GetServerSidePropsContext } from 'next';
import { getServerAuthSession } from '@/server/auth';

export type RequireAuthArgs<TProps extends Record<string, any>> = {
  redirectNotAuth?: string;
  getServerSideProps?: GetServerSideProps<TProps>;
};

export const requireAdmin = <TProps extends Record<string, any>>({
  redirectNotAuth = '/signin',
  getServerSideProps,
}: RequireAuthArgs<TProps>) => {
  return async (ctx: GetServerSidePropsContext) => {
    const session = await getServerAuthSession(ctx);

    if (!session)
      return {
        redirect: {
          destination: redirectNotAuth,
          permanent: false,
        },
      };

    if (!session.user.isAdministrator) {
      return {
        notFound: true,
      };
    }

    return (
      getServerSideProps?.(ctx) ?? {
        props: {},
      }
    );
  };
};
