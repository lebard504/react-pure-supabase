import { renderHook } from "@testing-library/react";
import { useNetBalanceTrendView } from "@/hooks/useNetBalanceTrendView";
import type { DashboardFilters } from "@/types";

jest.mock("@/hooks/useApi", () => ({ useApiQuery: jest.fn() }));
import { useApiQuery } from "@/hooks/useApi";

describe("useNetBalanceTrendView", () => {
  const mockUseApiQuery = useApiQuery as jest.Mock;

  beforeEach(() => jest.clearAllMocks());

  it("maps rows (date, balance)", () => {
    mockUseApiQuery.mockReturnValue({
      data: [
        { date: "2025-03-10T00:00:00Z", balance: "150.75" },
        { date: "2025-03-11",          balance: 200 },
        { date: "2025-03-12",          balance: null },
      ],
    });

    const filters: DashboardFilters = { from: "2025-03-01", to: "2025-03-31" };
    const { result } = renderHook(() => useNetBalanceTrendView(filters));

    expect(result.current).toEqual([
      { date: "2025-03-10", balance: 150.75 },
      { date: "2025-03-11", balance: 200 },
      { date: "2025-03-12", balance: 0 },
    ]);
  });
});