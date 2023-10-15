import { ChildrenProps } from "@/types";
import { useState } from "react";
import { SideNavContext } from "./SideNavContext";

export function SideNavProvider({ children }: ChildrenProps) {
    const [isSideNavOpen, setSideNavOpen] = useState(false);

    const openSideNav = () => {
        setSideNavOpen(true);
    };

    const closeSideNav = () => {
        setSideNavOpen(false);
    };

    return (
        <SideNavContext.Provider
            value={{ isSideNavOpen, openSideNav, closeSideNav }}>
            {children}
        </SideNavContext.Provider>
    );
}
