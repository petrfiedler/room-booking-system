import { ChildrenProps } from "@/types";
import { SideNav } from "@/components/SideNav";
import styles from "./Layout.module.css";

export const Layout = ({ children }: ChildrenProps) => {
    return (
        <div className={styles.layout}>
            <SideNav />
            <main>{children}</main>
        </div>
    );
};
