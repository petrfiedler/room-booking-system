import styles from "./AccountMenu.module.css";
import { Button } from "@/components/Button";
import { AccountInfo } from "@/components/AccountInfo";
import { useSession } from "next-auth/react";
import { useSideNav } from "@/contexts/SideNavContext";
export const AccountMenu = () => {
    const { data: session, status } = useSession();
    const isUserSignedIn = status === "authenticated";
    const { closeSideNav } = useSideNav();
    return (
        <section className={styles.accountMenu}>
            {isUserSignedIn ? (
                <AccountInfo />
            ) : (
                <Button
                    href="signin"
                    appearance="signin"
                    onClick={closeSideNav}>
                    Přihlásit se
                </Button>
            )}
        </section>
    );
};
