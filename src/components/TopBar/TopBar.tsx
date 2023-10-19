import Styles from "./TopBar.module.css";
import { BiMenu } from "react-icons/bi";
import { AppLogo } from "@/components/AppLogo";
import { useSideNav } from "@/contexts/SideNavContext";

export const TopBar = () => {
    const { openSideNav } = useSideNav();
    return (
        <section className={Styles.topBar}>
            <BiMenu className={Styles.hamburger} onClick={openSideNav} />
            <AppLogo />
        </section>
    );
};
