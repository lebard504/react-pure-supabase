import { renderHook } from "@testing-library/react";
import { useIncomeExpenseSeriesView } from "@/hooks/useIncomeExpenseSeriesView";
import type { DashboardFilters } from "@/types";

jest.mock("@/hooks/useApi", () => ({ useApiQuery: jest.fn() }));
import { useApiQuery } from "@/hooks/useApi";

describe("useIncomeExpenseSeriesView", () => {
  const mockUseApiQuery = useApiQuery as jest.Mock;

  beforeEach(() => jest.clearAllMocks());

  it("maps rows correctly", () => {
    mockUseApiQuery.mockReturnValue({
      data: [
        { date: "2025-03-10T12:00:00Z", income: "100.50", expense: 40, currency: "USD" },
        { date: "2025-03-11",          income: null,      expense: "25.75", currency: "USD" }
      ],
    });

    const filters: DashboardFilters = { from: "2025-03-01", to: "2025-03-31", currency: "USD" };
    const { result } = renderHook(() => useIncomeExpenseSeriesView(filters));

    expect(result.current).toEqual([
      { date: "2025-03-10", income: 100.5, expense: 40,    currency: "USD" },
      { date: "2025-03-11", income: 0,      expense: 25.75, currency: "USD" }
    ]);
  });
});