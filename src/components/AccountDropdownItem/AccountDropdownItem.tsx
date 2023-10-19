import styles from "./AccountDropdownItem.module.css";
import { ChildrenProps } from "@/types";
import { useRouter } from "next/router";
import classNames from "classnames";

type AccountDropdownItemProps = {
    href?: string;
    onClick?: (e: React.MouseEvent<HTMLLIElement>) => void;
    appearance?: "default" | "signout";
} & ChildrenProps;

export const AccountDropdownItem = ({
    href,
    onClick,
    appearance = "default",
    children,
}: AccountDropdownItemProps) => {
    const router = useRouter();

    return (
        <li
            className={classNames(styles.accountDropdownItem, {
                [styles.signout!]: appearance === "signout",
            })}
            onClick={(e) => {
                e.stopPropagation();
                if (href) {
                    router.push(href);
                }
                if (onClick) {
                    onClick(e);
                }
            }}>
            {children}
        </li>
    );
};
