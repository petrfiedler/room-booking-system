import Styles from "./NavLinksItem.module.css";
import classNames from "classnames";
import { ChildrenProps } from "@/types";
import { useRouter } from "next/router";
import { useSideNav } from "@/contexts/SideNavContext";

type NavLinksItemProps = {
    href: string;
    exact?: boolean;
} & ChildrenProps;

export const NavLinksItem = ({
    href,
    exact = false,
    children,
}: NavLinksItemProps) => {
    const router = useRouter();
    const { closeSideNav } = useSideNav();

    const isActive = () => {
        if (exact) {
            return router.pathname === href;
        } else {
            return router.pathname.startsWith(href);
        }
    };

    const classes = classNames(Styles.navItem, isActive() && Styles.active);

    return (
        <li
            className={classes}
            onClick={() => {
                router.push(href);
                closeSideNav();
            }}>
            {children}
        </li>
    );
};
