import { type Session } from "next-auth";
import { SessionProvider } from "next-auth/react";
import { type AppType } from "next/app";
import Head from "next/head";

import { SideNav } from "@/components/SideNav";

import { api } from "@/utils/api";

import "@/styles/globals.css";
import styles from "./_app.module.css";

const MyApp: AppType<{ session: Session | null }> = ({
    Component,
    pageProps: { session, ...pageProps },
}) => {
    return (
        <SessionProvider session={session}>
            <Head>
                <title>Rezervační systém učeben</title>
            </Head>
            <SideNav />
            <main className={styles.main}>
                <Component {...pageProps} />
            </main>
        </SessionProvider>
    );
};

export default api.withTRPC(MyApp);
