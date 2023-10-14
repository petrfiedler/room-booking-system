import { ChildrenProps } from "@/types";
import { SideNav } from "@/components/SideNav";
import { TopBar } from "@/components/TopBar";
import styles from "./Layout.module.css";
import { useState } from "react";

export const Layout = ({ children }: ChildrenProps) => {
    /* TODO: use context, so sidebar can close when clicking on links */
    const [isSideNavOpen, setSideNavOpen] = useState(false);

    return (
        <div className={styles.layout}>
            <TopBar setSideNavOpen={setSideNavOpen} />
            <SideNav
                isSideNavOpen={isSideNavOpen}
                setSideNavOpen={setSideNavOpen}
            />
            <main>{children}</main>
        </div>
    );
};
