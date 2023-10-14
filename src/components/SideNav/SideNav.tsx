import styles from "./SideNav.module.css";
import { AppLogo } from "@/components/AppLogo";
import { NavLinks } from "@/components/NavLinks";

export const SideNav = () => {
    return (
        <nav className={styles.nav}>
            <AppLogo />
            <NavLinks />
        </nav>
    );
};
