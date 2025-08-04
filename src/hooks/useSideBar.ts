import { useContext } from "react";
import SideBarContext from "../contexts/SideBarContext";

export const useSideBar = () => {
    const context = useContext(SideBarContext);

    if (context === undefined) {
        throw new Error("useSideBar must be used within a SideBarContext.Provider");
    }

    return context;
};
