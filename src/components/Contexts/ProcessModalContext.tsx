import { createContext } from "react";

export const ProcessModalContext = createContext<{
    onProcess: () => void;
    onClosed: () => void;
    onOpened: (currentRow: any, type: string) => void;
    onDeleted: (currentRow: any) => void;
    currentNode: any | null;
    currentComponent: string;
    isOpen: boolean;
}>({
    onProcess: () => {},
    onClosed: () => {},
    onOpened: () => {},
    onDeleted: () => {},
    currentNode: null,
    currentComponent: "Default",
    isOpen: false,
});