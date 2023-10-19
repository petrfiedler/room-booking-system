import { ChildrenProps, ClassNameProps } from "@/types";
import { MouseEventHandler } from "react";
import { Loading } from "@/components/Loading";
import { useRouter } from "next/router";
import styles from "./Button.module.css";
import classNames from "classnames";

type ButtonProps = {
    onClick?: MouseEventHandler<HTMLButtonElement>;
    href?: string;
    loading?: boolean;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    appearance?: "default" | "signin";
} & ChildrenProps &
    ClassNameProps;

export const Button = ({
    onClick,
    loading,
    type = "button",
    href,
    disabled,
    className,
    children,
    appearance = "default",
}: ButtonProps) => {
    const router = useRouter();

    return (
        <button
            type={type}
            className={classNames(
                styles.button,
                { [styles.disabled!]: disabled },
                className,
                {
                    [styles.signin!]: appearance === "signin",
                }
            )}
            onClick={(e) => {
                if (href) {
                    router.push(href);
                }
                if (onClick) {
                    onClick(e);
                }
            }}>
            {loading ? <Loading /> : children}
        </button>
    );
};
