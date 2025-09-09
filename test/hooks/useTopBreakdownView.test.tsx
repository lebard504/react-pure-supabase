import { renderHook } from "@testing-library/react";
import { useTopBreakdownView } from "@/hooks/useTopBreakdownView";
import type { DashboardFilters } from "@/types";

jest.mock("@/hooks/useApi", () => ({ useApiQuery: jest.fn() }));
import { useApiQuery } from "@/hooks/useApi";

describe("useTopBreakdownView", () => {
  const mockUseApiQuery = useApiQuery as jest.Mock;

  beforeEach(() => jest.clearAllMocks());

  it("maps rows (name, value, currency)", () => {
    mockUseApiQuery.mockReturnValue({
      data: [
        { name: "Netflix", value: "50.5",  currency: "USD" },
        { name: "Spotify", value: 20,      currency: "USD" },
        { name: "Amazon",  value: null,    currency: "USD" },
      ],
    });

    const filters: DashboardFilters = { from: "2025-03-01", to: "2025-03-31", currency: "USD" };
    const { result } = renderHook(() => useTopBreakdownView(filters, "categories", "expense", 3));

    expect(result.current).toEqual([
      { name: "Netflix", value: 50.5, currency: "USD" },
      { name: "Spotify", value: 20,   currency: "USD" },
      { name: "Amazon",  value: 0,    currency: "USD" },
    ]);
  });
});