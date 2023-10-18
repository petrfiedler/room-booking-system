import styles from "./AccountMenu.module.css";
import { Button } from "@/components/Button";
export const AccountMenu = () => {
    const isUserSignedIn = false;
    return (
        <section className={styles.accountMenu}>
            {isUserSignedIn ? (
                <p>uživatel přihlášen</p>
            ) : (
                <Button href="signin" appearance="signin">
                    Přihlásit se
                </Button>
            )}
        </section>
    );
};
