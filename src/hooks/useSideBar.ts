import { useContext } from "react";
import { SideBarContext } from "../App";

export const useSideBar = () => {
    const context = useContext(SideBarContext);

    if (context === undefined) {
        throw new Error("useSideBar must be used within a SideBarContext.Provider");
    }

    return context;
};
