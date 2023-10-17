import type { GetServerSideProps, GetServerSidePropsContext } from 'next';
import { getServerAuthSession } from '@/server/auth';

export type RequireNotAuthArgs<TProps extends Record<string, any>> = {
  redirect: string;
  getServerSideProps?: GetServerSideProps<TProps>;
};

export const requireNotAuth = <TProps extends Record<string, any>>({
  redirect,
  getServerSideProps,
}: RequireNotAuthArgs<TProps>) => {
  return async (ctx: GetServerSidePropsContext) => {
    const session = await getServerAuthSession(ctx);

    if (session) {
      return {
        redirect: {
          destination: redirect,
          permanent: false,
        },
      };
    }

    return (
      getServerSideProps?.(ctx) ?? {
        props: {},
      }
    );
  };
};
