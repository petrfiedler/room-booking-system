import styles from "./SideNav.module.css";
import { AppLogo } from "@/components/AppLogo";
import { NavLinks } from "@/components/NavLinks";
import { AccountMenu } from "@/components/AccountMenu";
import classNames from "classnames";
import { BiX } from "react-icons/bi";
import { useSideNav } from "@/contexts/SideNavContext";

export const SideNav = () => {
    const { isSideNavOpen, closeSideNav } = useSideNav();
    const classes = classNames(styles.nav, isSideNavOpen && styles.open);
    return (
        <nav className={classes}>
            <AppLogo className={styles.logo} />
            <BiX className={styles.close} onClick={closeSideNav} />
            <NavLinks />
            <AccountMenu />
        </nav>
    );
};
