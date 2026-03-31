import { createContext } from "react";
import type { getTextFromImageResponse } from "../services/getTextFromImage";

type ContextType = {
    data: getTextFromImageResponse | undefined,
    setData: (data: getTextFromImageResponse | undefined) => void
}

export const TextFromImageContext = createContext<ContextType | undefined>(undefined);