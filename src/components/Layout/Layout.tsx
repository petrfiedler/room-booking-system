import { ChildrenProps } from "@/types";
import { SideNav } from "@/components/SideNav";
import { TopBar } from "@/components/TopBar";
import styles from "./Layout.module.css";
import { SideNavProvider } from "@/contexts/SideNavContext";

export const Layout = ({ children }: ChildrenProps) => {
    return (
        <div className={styles.layout}>
            <SideNavProvider>
                <TopBar />
                <SideNav />
            </SideNavProvider>
            <main>{children}</main>
        </div>
    );
};
