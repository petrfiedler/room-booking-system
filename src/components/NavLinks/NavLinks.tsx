import Styles from "./NavLinks.module.css";
import { NavLinksItem } from "@/components/NavLinksItem";
import { BiHomeAlt2, BiDoorOpen, BiGroup } from "react-icons/bi";

export const NavLinks = () => {
    return (
        <ul className={Styles.navLinks}>
            <NavLinksItem href="/" exact>
                <BiHomeAlt2 /> domů
            </NavLinksItem>
            <NavLinksItem href="/rooms">
                <BiDoorOpen /> místnosti
            </NavLinksItem>
            <NavLinksItem href="/groups">
                <BiGroup /> skupiny
            </NavLinksItem>
        </ul>
    );
};
