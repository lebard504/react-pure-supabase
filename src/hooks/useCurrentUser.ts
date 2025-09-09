export function useCurrentUserId(): string | undefined {
    if (typeof window === "undefined") return undefined;
  
    const ls = localStorage.getItem("user_data");
    if (!ls) return undefined;
  
    try {
      const parsed = JSON.parse(ls);
      return parsed?.id as string | undefined;
    } catch {
      return undefined;
    }
  }