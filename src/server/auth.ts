import { PrismaAdapter } from '@next-auth/prisma-adapter';
import { type GetServerSidePropsContext } from 'next';
import {
  getServerSession,
  type DefaultSession,
  type NextAuthOptions,
} from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { prisma } from '@/server/prisma';
import { credentialsSignUpSchema, credentialsSignInSchema } from '@/validation';
import GitHubProvider, { GithubProfile } from 'next-auth/providers/github';
import { env } from '@/env.mjs';
import { hash, compare } from 'bcrypt';
import { DefaultJWT } from 'next-auth/jwt';

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    id: string;
    emailVerified: Date | null;
    isAdministrator: boolean;
    // ...other properties
    // role: UserRole;
  }
}

declare module 'next-auth' {
  interface Session extends DefaultSession {
    user: DefaultSession['user'] & {
      id: string;
      emailVerified: Date | null;
      isAdministrator: boolean;
      // ...other properties
      // role: UserRole;
    };
  }

  interface User {
    id: string;
    name: string | null;
    email: string | null;
    password: string | null;
    emailVerified: Date | null;
    isAdministrator: boolean;
  }
}
export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GitHubProvider({
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
      profile: async (profile: GithubProfile) => {
        const user = await prisma.user.upsert({
          where: {
            email: profile.email!,
          },
          create: {
            email: profile.email!,
            image: profile.avatar_url,
            name: profile.name,
          },
          update: {
            image: profile.avatar_url,
            name: profile.name,
          },
        });

        return user;
      },
    }),
    CredentialsProvider({
      name: 'Credentials',
      id: 'credentials-signin',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const parsedCredentials = credentialsSignInSchema.safeParse({
          email: credentials?.email,
          password: credentials?.password,
        });

        if (!parsedCredentials.success) return null;

        const user = await prisma.user.findFirst({
          where: {
            email: parsedCredentials.data.email,
          },
        });

        if (!user || !user.password) return null;

        const passwordMatch = await compare(
          parsedCredentials.data.password,
          user.password
        );

        if (!passwordMatch) return null;

        return user;
      },
    }),
    CredentialsProvider({
      name: 'Credentials',
      id: 'credentials-signup',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
        confirmPassword: { label: 'Confirm password', type: 'password' },
      },
      async authorize(credentials) {
        const parsedCredentials = credentialsSignUpSchema.safeParse({
          email: credentials?.email,
          password: credentials?.password,
          confirmPassword: credentials?.confirmPassword,
        });

        if (!parsedCredentials.success) return null;

        const user = await prisma.user.upsert({
          where: {
            email: parsedCredentials.data.email,
          },
          create: {
            email: parsedCredentials.data.email,
            password: await hash(parsedCredentials.data.password, 10),
          },
          update: {
            password: await hash(parsedCredentials.data.password, 10),
          },
        });

        await prisma.account.create({
          data: {
            userId: user.id,
            type: 'email',
            provider: 'email',
            providerAccountId: user.id,
          },
        });

        return user;
      },
    }),
  ],
  callbacks: {
    jwt: ({ token, user }) => {
      const isSignIn = user ? true : false;

      if (!isSignIn) return token;

      return {
        ...token,
        id: user.id,
        isAdministrator: user.isAdministrator,
        emailVerified: user.emailVerified,
      };
    },
    session: ({ session, token }) => {
      return {
        ...session,
        user: {
          ...session.user,
          id: token.id,
          isAdministrator: token.isAdministrator,
          emailVerified: token.emailVerified,
        },
      };
    },
  },
  secret: env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 Days
  },
};

export const getServerAuthSession = (ctx: {
  req: GetServerSidePropsContext['req'];
  res: GetServerSidePropsContext['res'];
}) => {
  return getServerSession(ctx.req, ctx.res, authOptions);
};
