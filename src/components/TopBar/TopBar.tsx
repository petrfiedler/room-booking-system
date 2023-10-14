import Styles from "./TopBar.module.css";
import { BiMenu } from "react-icons/bi";
import { AppLogo } from "@/components/AppLogo";

type TopBarProps = {
    setSideNavOpen: (value: boolean) => void;
};

export const TopBar = ({ setSideNavOpen }: TopBarProps) => {
    return (
        <section className={Styles.topBar}>
            <BiMenu
                className={Styles.hamburger}
                onClick={() => {
                    setSideNavOpen(true);
                }}
            />
            <AppLogo />
        </section>
    );
};
