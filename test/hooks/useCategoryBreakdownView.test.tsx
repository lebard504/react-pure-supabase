import { renderHook } from "@testing-library/react";
import { useCategoryBreakdownView } from "@/hooks/useCategoryBreakdownView";
import type { DashboardFilters } from "@/types";

jest.mock("@/hooks/useApi", () => ({ useApiQuery: jest.fn() }));
import { useApiQuery } from "@/hooks/useApi";

describe("useCategoryBreakdownView", () => {
  const mockUseApiQuery = useApiQuery as jest.Mock;

  beforeEach(() => jest.clearAllMocks());

  it("maps rows (name, value, currency) and ignores unknown fields", () => {
    mockUseApiQuery.mockReturnValue({
      data: [
        { name: "Transport", value: "1000", currency: "USD", color: "#ff0000" },
        { name: "Food",      value: 500,    currency: "USD" },
        { name: "Streaming", value: "8.25", currency: "USD", extra: "ignored" },
      ],
    });

    const filters: DashboardFilters = { from: "2025-03-01", to: "2025-03-31", currency: "USD" };
    const { result } = renderHook(() => useCategoryBreakdownView(filters));

    expect(result.current).toEqual([
      { name: "Transport", value: 1000, currency: "USD" },
      { name: "Food",      value: 500,  currency: "USD" },
      { name: "Streaming", value: 8.25, currency: "USD" },
    ]);
  });
});