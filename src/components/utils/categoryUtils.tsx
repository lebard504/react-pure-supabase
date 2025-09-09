export enum CategoryTypeEnum {
    CLOTHING = "CLOTHING",
    ACCESSORIES = "ACCESSORIES",
    FRAGILE = "FRAGILE",
  }
  
  export function getCategoryLabel(category?: string): string {
    switch (category) {
      case CategoryTypeEnum.CLOTHING:
        return "Ropa";
      case CategoryTypeEnum.ACCESSORIES:
        return "Accesorio";
      case CategoryTypeEnum.FRAGILE:
        return "Frágil";
      default:
        return "-";
    }
  }