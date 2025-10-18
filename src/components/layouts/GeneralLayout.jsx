import React from "react";
import { Header } from "./Header";

export const GeneralLayout = ({ children }) => {
    return (
        <div>
            <Header />
            {children}
        </div>
    );
};
