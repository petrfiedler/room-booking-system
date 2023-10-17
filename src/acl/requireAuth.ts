import type { GetServerSideProps, GetServerSidePropsContext } from 'next';
import { getServerAuthSession } from '@/server/auth';

export type RequireAuthArgs<TProps extends Record<string, any>> = {
  redirect: string;
  getServerSideProps?: GetServerSideProps<TProps>;
};

export const requireAuth = <TProps extends Record<string, any>>({
  redirect,
  getServerSideProps,
}: RequireAuthArgs<TProps>) => {
  return async (ctx: GetServerSidePropsContext) => {
    const session = await getServerAuthSession(ctx);

    if (!session)
      return {
        redirect: {
          destination: redirect,
          permanent: false,
        },
      };

    return (
      getServerSideProps?.(ctx) ?? {
        props: {},
      }
    );
  };
};
