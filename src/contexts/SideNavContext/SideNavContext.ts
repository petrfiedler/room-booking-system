import { createContext } from "react";

type SideNavContextType = {
    isSideNavOpen: boolean;
    openSideNav: () => void;
    closeSideNav: () => void;
};

export const SideNavContext = createContext<SideNavContextType | undefined>(
    undefined
);
