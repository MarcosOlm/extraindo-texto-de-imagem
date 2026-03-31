import { useState } from "react";
import { TextFromImageContext } from "../contexts/textFromImageContext";
import type { getTextFromImageResponse } from "../services/getTextFromImage"

function TextFromImageProvider({children}: {children: React.ReactNode}) {
    const [data, setData] = useState<getTextFromImageResponse | undefined>(undefined); 

    return (
        <TextFromImageContext.Provider value={{data, setData}}>
            {children}
        </TextFromImageContext.Provider>
    );
}

export default TextFromImageProvider