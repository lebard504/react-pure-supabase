import { createContext, useContext } from "react";

interface ProductSelectionIdsContextType {
  selectedProductsIds: string[];
  setSelectedProductsIds: (ids: string[]) => void;
  currentTotal: number;
  setCurrentTotal: (total: number) => void;
}

export const ProductSelectionIdsContext = createContext<ProductSelectionIdsContextType>({
  selectedProductsIds: [],
  setSelectedProductsIds: () => {},
  currentTotal: 0,
  setCurrentTotal: () => {},
});

export const useProductSelectionIdsContext = () => useContext(ProductSelectionIdsContext);


