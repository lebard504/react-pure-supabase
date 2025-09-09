import React, { useContext } from "react";
import { render, screen, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { CategoriesProvider } from "@/components/Categories";
import { CategoriesContext } from "@/components/Contexts/CategoriesContext";

// ---- Mock hooks used by the provider
jest.mock("@/hooks/useCategories", () => ({ useCategories: jest.fn() }));
jest.mock("@/hooks/useCreateCategory", () => ({ useCreateCategory: jest.fn() }));
jest.mock("@/hooks/useDeleteCategory", () => ({ useDeleteCategory: jest.fn() }));

// ---- Mock i18n
jest.mock("react-i18next", () => ({ useTranslation: () => ({ t: (k: string) => k }) }));

// ---- Mock SweetAlert2
jest.mock("sweetalert2", () => ({ __esModule: true, default: { fire: jest.fn() } }));
import Swal from "sweetalert2";

// Imports *after* mocks
import { useCategories } from "@/hooks/useCategories";
import { useCreateCategory } from "@/hooks/useCreateCategory";
import { useDeleteCategory } from "@/hooks/useDeleteCategory";

type Ctx = React.ContextType<typeof CategoriesContext>;

function Consumer() {
  const ctx = useContext(CategoriesContext) as Ctx;
  if (!ctx) return null;
  return (
    <div>
      <div data-testid="isBusy">{String(ctx.isBusy)}</div>
      <div data-testid="modalOpen">{String(ctx.modalOpen)}</div>

      <button onClick={ctx.openModal}>open</button>
      <button onClick={ctx.closeModal}>close</button>
      <button onClick={() => ctx.submitCategory({ name: "Food", kind: "expense", color: "#ff0000" })}>
        submit-ok
      </button>
      <button onClick={() => ctx.deleteCategory("cat-1")}>delete</button>
    </div>
  );
}

describe("CategoriesProvider", () => {
  const mockUseCategories = useCategories as jest.Mock;
  const mockUseCreateCategory = useCreateCategory as jest.Mock;
  const mockUseDeleteCategory = useDeleteCategory as jest.Mock;
  const swalFire = (Swal.fire as unknown) as jest.Mock;

  // Silence provider's console.error in error test(s)
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();

    consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    // default happy-path
    mockUseCategories.mockReturnValue({
      data: [{ id: "cat-1", name: "Food", color: "#ff0000", kind: "expense" }],
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
    });

    mockUseCreateCategory.mockReturnValue({
      upsert: jest.fn().mockResolvedValue(undefined),
      isLoading: false,
    });

    mockUseDeleteCategory.mockReturnValue({
      remove: jest.fn().mockResolvedValue(undefined),
      isLoading: false,
    });

    swalFire.mockResolvedValue({ isConfirmed: true });
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  it("renders spinner when loading", () => {
    mockUseCategories.mockReturnValue({
      data: [],
      isLoading: true,
      isError: false,
      error: null,
      refetch: jest.fn(),
    });

    render(
      <CategoriesProvider>
        <div>child</div>
      </CategoriesProvider>
    );

    // Flowbite Spinner renders role="status" (no "progressbar")
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders error message when error state", () => {
    mockUseCategories.mockReturnValue({
      data: [],
      isLoading: false,
      isError: true,
      error: new Error("boom"),
      refetch: jest.fn(),
    });

    render(
      <CategoriesProvider>
        <div>child</div>
      </CategoriesProvider>
    );

    expect(screen.getByText("error_loading_categories")).toBeInTheDocument();
  });

  it("exposes context and can open/close modal", async () => {
    render(
      <CategoriesProvider>
        <Consumer />
      </CategoriesProvider>
    );

    expect(screen.getByTestId("modalOpen").textContent).toBe("false");

    await userEvent.click(screen.getByText("open"));
    expect(screen.getByTestId("modalOpen").textContent).toBe("true");

    await userEvent.click(screen.getByText("close"));
    expect(screen.getByTestId("modalOpen").textContent).toBe("false");
  });

  it("submitCategory success: upsert, swal success, refetch, close modal", async () => {
    const refetch = jest.fn();
    const upsert = jest.fn().mockResolvedValue(undefined);

    mockUseCategories.mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
      error: null,
      refetch,
    });
    mockUseCreateCategory.mockReturnValue({ upsert, isLoading: false });

    render(
      <CategoriesProvider>
        <Consumer />
      </CategoriesProvider>
    );

    await userEvent.click(screen.getByText("open"));
    expect(screen.getByTestId("modalOpen").textContent).toBe("true");

    await act(async () => {
      await userEvent.click(screen.getByText("submit-ok"));
    });

    expect(upsert).toHaveBeenCalledTimes(1);
    expect(upsert.mock.calls[0][0]).toEqual({
      values: { name: "Food", kind: "expense", color: "#ff0000" },
      editingId: undefined,
    });

    expect(swalFire).toHaveBeenCalledWith("success", "saved_success", "success");
    expect(refetch).toHaveBeenCalled();

    await waitFor(() => {
      expect(screen.getByTestId("modalOpen").textContent).toBe("false");
    });
  });

  it("submitCategory error shows swal error", async () => {
    const upsert = jest.fn().mockRejectedValue(new Error("fail"));
    mockUseCreateCategory.mockReturnValue({ upsert, isLoading: false });

    render(
      <CategoriesProvider>
        <Consumer />
      </CategoriesProvider>
    );

    await act(async () => {
      await userEvent.click(screen.getByText("submit-ok"));
    });

    expect(swalFire).toHaveBeenCalledWith("Error", "save_error", "error");
  });

  it("deleteCategory confirms, calls remove, shows swal success", async () => {
    const remove = jest.fn().mockResolvedValue(undefined);
    const refetch = jest.fn();

    mockUseDeleteCategory.mockReturnValue({ remove, isLoading: false });
    mockUseCategories.mockReturnValue({
      data: [],
      isLoading: false,
      isError: false,
      error: null,
      refetch,
    });

    render(
      <CategoriesProvider>
        <Consumer />
      </CategoriesProvider>
    );

    await act(async () => {
      await userEvent.click(screen.getByText("delete"));
    });

    expect(swalFire).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "confirm_delete",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "confirm_yes",
        cancelButtonText: "confirm_cancel",
      })
    );

    expect(remove).toHaveBeenCalledWith("cat-1");
    expect(swalFire).toHaveBeenCalledWith("success", "delete_success", "success");
    expect(refetch).toHaveBeenCalled();
  });

  it("deleteCategory aborts if confirmation is cancelled", async () => {
    (swalFire as jest.Mock).mockResolvedValueOnce({ isConfirmed: false });
    const remove = jest.fn();
    mockUseDeleteCategory.mockReturnValue({ remove, isLoading: false });

    render(
      <CategoriesProvider>
        <Consumer />
      </CategoriesProvider>
    );

    await act(async () => {
      await userEvent.click(screen.getByText("delete"));
    });

    expect(remove).not.toHaveBeenCalled();
  });

  it("deleteCategory error shows swal error", async () => {
    const remove = jest.fn().mockRejectedValue(new Error("boom"));
    mockUseDeleteCategory.mockReturnValue({ remove, isLoading: false });

    render(
      <CategoriesProvider>
        <Consumer />
      </CategoriesProvider>
    );

    await act(async () => {
      await userEvent.click(screen.getByText("delete"));
    });

    expect(swalFire).toHaveBeenCalledWith("Error", "delete_error", "error");
  });
});