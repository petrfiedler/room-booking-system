import { useContext } from "react";
import { SideNavContext } from "./SideNavContext";

export function useSideNav() {
    const context = useContext(SideNavContext);
    if (!context) {
        throw new Error("useSideNav must be used within a SideNavProvider");
    }
    return context;
}
