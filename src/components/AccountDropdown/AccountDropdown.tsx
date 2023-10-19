import styles from "./AccountDropdown.module.css";
import { BiLogOut, BiUser } from "react-icons/bi";
import { useRouter } from "next/router";
import { signOut } from "next-auth/react";
import { AccountDropdownItem } from "@/components/AccountDropdownItem";
export const AccountDropdown = () => {
    const router = useRouter();
    return (
        <ul className={styles.accountDropdown}>
            <AccountDropdownItem href="profile">
                <BiUser />
                zobrazit profil
            </AccountDropdownItem>
            <AccountDropdownItem onClick={signOut} appearance="signout">
                <BiLogOut />
                odhlásit se
            </AccountDropdownItem>
        </ul>
    );
};
