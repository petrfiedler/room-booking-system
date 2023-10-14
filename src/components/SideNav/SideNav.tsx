import styles from "./SideNav.module.css";
import { AppLogo } from "@/components/AppLogo";
import { NavLinks } from "@/components/NavLinks";
import classNames from "classnames";
import { BiX } from "react-icons/bi";

type SideNavProps = {
    isSideNavOpen: boolean;
    setSideNavOpen: (value: boolean) => void;
};

export const SideNav = ({ isSideNavOpen, setSideNavOpen }: SideNavProps) => {
    const classes = classNames(styles.nav, isSideNavOpen && styles.open);
    return (
        <nav className={classes}>
            <AppLogo className={styles.logo} />
            <BiX
                className={styles.close}
                onClick={() => {
                    setSideNavOpen(false);
                }}
            />
            <NavLinks />
        </nav>
    );
};
