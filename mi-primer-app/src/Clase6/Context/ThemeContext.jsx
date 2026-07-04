import { createContext, useState } from "react";

export const ThemeContext = createContext();

const ThemeContextProvider = ({children}) => {
    const [modoDark, setModoDark] = useState(false);

    const toggleModoDark = () => {
        setModoDark(modoDark ? false : true);
    }

    return <ThemeContext.Provider value={{modoDark, toggleModoDark}}>
        {children}
    </ThemeContext.Provider>
}

export default ThemeContextProvider