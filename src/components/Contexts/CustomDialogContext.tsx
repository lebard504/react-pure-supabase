import { createContext, useContext } from "react";

export interface CustomDialogContextType {
  setOnConfirm: (handler: () => Promise<boolean>) => void;
}

const defaultContext: CustomDialogContextType = {
  setOnConfirm: () => {}
};

export const CustomDialogContext = createContext<CustomDialogContextType>(defaultContext);

export const useCustomDialogContext = (): CustomDialogContextType => useContext(CustomDialogContext);