import { useCallback, useMemo, useState } from "react";
import { Spinner } from "flowbite-react";
import { TransactionsContext } from "@/components/Contexts/TransactionsContext";
import { useTransactions } from "@/hooks/useTransactions";
import { useCreateTransaction } from "@/hooks/useCreateTransaction";
import { useDeleteTransaction } from "@/hooks/useDeleteTransaction";
import { useCategoriesMini } from "@/hooks/useCategoriesMini";
import { useAccountsMiniFull } from "@/hooks/useAccountsMini";
import type { TransactionView, TransactionInput } from "@/types";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";

type Props = { children?: React.ReactNode };

export function TransactionsProvider({ children }: Props) {
  const { t } = useTranslation("common");
  const [editing, setEditing] = useState<TransactionView | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { data, isLoading, isError, error, refetch } = useTransactions();
  const { upsert, isLoading: saving } = useCreateTransaction();
  const { remove, isLoading: deleting } = useDeleteTransaction();

  const { data: catsMini = [] } = useCategoriesMini();
  const { data: accsMini = [] } = useAccountsMiniFull();

  const categoryKindById = useMemo(() => {
    const m = new Map<string, "income"|"expense"|"transfer">();
    catsMini.forEach((c: {id:string; kind:"income"|"expense"|"transfer"}) => {
      if (c.id && c.kind) m.set(c.id, c.kind);
    });
    return m;
  }, [catsMini]);

  const accountCurrencyById = useMemo(() => {
    const m = new Map<string, "HNL"|"USD">();
    accsMini.forEach((a: {id:string; currency:"HNL"|"USD"}) => {
      if (a.id && a.currency) m.set(a.id, a.currency);
    });
    return m;
  }, [accsMini]);

  const accountOptions = useMemo(() => {
    const o: Record<string,string> = {};
    accsMini.forEach((a: {id:string; name:string}) => { o[a.id] = a.name; });
    return o;
  }, [accsMini]);

  const categoryOptions = useMemo(() => {
    const o: Record<string,string> = {};
    catsMini.forEach((c: {id:string; name:string}) => { o[c.id] = c.name; });
    return o;
  }, [catsMini]);

  const openModal  = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  const submitTransaction = useCallback(
    async (values: TransactionInput, editingId?: string) => {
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

  const deleteTransaction = useCallback(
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
      } catch {
        await Swal.fire("Error", t("delete_error"), "error");
      }
    },
    [remove, refetch, t]
  );

  const value = useMemo(
    () => ({
      data: (data ?? []) as TransactionView[],
      refetch,
      modalOpen,
      openModal,
      closeModal,
      editing,
      setEditing,
      submitTransaction,
      deleteTransaction,
      accountOptions,
      categoryOptions,
      categoryKindById,
      accountCurrencyById,
    }),
    [
      data, refetch, modalOpen, openModal, closeModal, editing,
      submitTransaction, deleteTransaction,
      accountOptions, categoryOptions, categoryKindById, accountCurrencyById
    ]
  );

  if (isLoading || saving || deleting)
    return <div className="py-10 grid place-items-center"><Spinner size="lg" color="info" /></div>;
  if (isError) {
    console.error(error);
    return <p className="text-red-600">{t("error_loading_transactions")}</p>;
  }

  return <TransactionsContext.Provider value={value}>{children}</TransactionsContext.Provider>;
}