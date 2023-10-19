import Styles from "./AppLogo.module.css";
import { useRouter } from "next/router";
import { ClassNameProps } from "@/types";
import classNames from "classnames";

export const AppLogo = ({ className }: ClassNameProps) => {
    const router = useRouter();

    return (
        <section
            className={classNames(Styles.logo, className)}
            onClick={() => router.push("/")}>
            Rezervátor {/* idk */}
        </section>
    );
};
