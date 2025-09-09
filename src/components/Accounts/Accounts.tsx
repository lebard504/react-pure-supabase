import { useCallback, useMemo, useState } from "react";
import { Spinner } from "flowbite-react";
import { useAccounts } from "@/hooks/useAccounts";
import { AccountsContext } from "@/components/Contexts/AccountsContext";
import type { Account, AccountInput } from "@/types";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";
import { useCreateAccount } from "@/hooks/useCreateAccount";
import { useDeleteAccount } from "@/hooks/useDeleteAccount";

type Props = { children?: React.ReactNode };

export function AccountsProvider({ children }: Props) {
  const { t } = useTranslation("common");
  const [editing, setEditing] = useState<Account | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { data, isLoading, isError, error, refetch } = useAccounts();
  const { upsert, isLoading: saving } = useCreateAccount();
  const { remove, isLoading: deleting } = useDeleteAccount();

  const openModal  = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  const submitAccount = useCallback(
    async (values: AccountInput, editingId?: string) => {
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

  const deleteAccount = useCallback(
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
      submitAccount,
      deleteAccount,
    }),
    [data, isLoading, saving, deleting, refetch, modalOpen, openModal, closeModal, editing, submitAccount, deleteAccount]
  );

  if (isLoading) return <div className="py-10 grid place-items-center"><Spinner size="lg" color="info" /></div>;
  if (isError) {
    console.error(error);
    return <p className="text-red-600">{t("error_loading_accounts")}</p>;
  }

  return <AccountsContext.Provider value={value}>{children}</AccountsContext.Provider>;
}