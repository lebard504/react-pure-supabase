import React, { useContext } from "react";
import { Card } from "flowbite-react";
import { useTranslation } from "react-i18next";
import { TransactionsProvider } from "@/components/Transactions";
import { TransactionsContext } from "@/components/Contexts/TransactionsContext";
import { TransactionsTable } from "@/components/Transactions/TransactionsTable";
import { CenteredModal } from "@/components/CenteredModal";
import { TransactionForm } from "@/components/Forms/TransactionForm";

function TransactionsPageInner() {
  const { t } = useTranslation("common");
  const { modalOpen, closeModal, editing } = useContext(TransactionsContext);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-charcoal dark:text-white">{t("transactions_title")}</h2>
        <p className="text-sm text-steelGray dark:text-gray-300">{t("transactions_subtitle")}</p>
      </div>

      <Card className="!bg-white !border-gray-200 dark:!bg-gray-900 dark:!border-gray-700">
        <TransactionsTable />
      </Card>

      <CenteredModal
        open={modalOpen}
        onClose={closeModal}
        size="lg"
        title={editing ? t("edit_transaction") : t("create_transaction")}
      >
        <TransactionForm />
      </CenteredModal>
    </div>
  );
}

export function TransactionsPage() {
  return (
    <TransactionsProvider>
      <TransactionsPageInner />
    </TransactionsProvider>
  );
}