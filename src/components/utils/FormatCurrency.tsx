export function formatCurrency(value?: number): string {
    if (value === undefined || value === null) {
        return "$0.00";
    }

    return value ? `$${value.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}` : "$0.00";
}

export function formatLocalCurrency(value?: number): string {
  if (value === undefined || value === null) {
      return "$0.00";
  }

  return value ? `L. ${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}` : "$0.00";
}