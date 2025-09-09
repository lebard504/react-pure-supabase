import { useCallback, useMemo, useState } from "react";
import { Spinner } from "flowbite-react";
import { useCategories } from "@/hooks/useCategories";
import { CategoriesContext } from "@/components/Contexts/CategoriesContext";
import type { Category, CategoryInput } from "@/types";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";
import { useCreateCategory } from "@/hooks/useCreateCategory";
import { useDeleteCategory } from "@/hooks/useDeleteCategory";

type Props = { children?: React.ReactNode };

export function CategoriesProvider({ children }: Props) {
  const { t } = useTranslation("common");
  const [editing, setEditing] = useState<Category | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { data, isLoading, isError, error, refetch } = useCategories();
  const { upsert, isLoading: saving } = useCreateCategory();
  const { remove, isLoading: deleting } = useDeleteCategory();

  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  const submitCategory = useCallback(
    async (values: CategoryInput, editingId?: string) => {
      try {
        await upsert({ values, editingId });
        await Swal.fire(t("success"), t("saved_success"), "success");
        refetch();
        closeModal();
        setEditing(null);
      } catch {
        await Swal.fire("Error", t("save_error"), "error");
      }
    },
    [upsert, refetch, closeModal, t]
  );

  const deleteCategory = useCallback(
    async (id: string) => {
      const result = await Swal.fire({
        title: t("confirm_delete"),
        icon: "question",
        showCancelButton: true,
        confirmButtonText: t("confirm_yes"),
        cancelButtonText: t("confirm_cancel"),
      });
      if (!result.isConfirmed) return;
      try {
        await remove(id);
        await Swal.fire(t("success"), t("delete_success"), "success");
        refetch();
      } 
      catch {
        await Swal.fire("Error", t("delete_error"), "error");
      }
    },
    [remove, refetch, t]
  );

  const value = useMemo(
    () => ({
      data: data ?? [],
      isBusy: isLoading || saving || deleting,
      refetch,
      modalOpen,
      openModal,
      closeModal,
      editing,
      setEditing,
      submitCategory,
      deleteCategory,
    }),
    [data, isLoading, saving, deleting, refetch, modalOpen, openModal, closeModal, editing, submitCategory, deleteCategory]
  );

  if (isLoading) return <div className="py-10 grid place-items-center"><Spinner size="lg" color="info" /></div>;
  if (isError) {
    console.error(error);
    return <p className="text-red-600">{t("error_loading_categories")}</p>;
  }

  return <CategoriesContext.Provider value={value}>{children}</CategoriesContext.Provider>;
}