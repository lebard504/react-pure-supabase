import { useContext } from "react";
import { Card } from "flowbite-react";
import { useTranslation } from "react-i18next";
import { AccountsProvider } from "@/components/Accounts";
import { AccountsContext } from "@/components/Contexts/AccountsContext";
import { AccountsTable } from "@/components/Accounts/AccountsTable";
import { CenteredModal } from "@/components/CenteredModal";
import { AccountForm } from "@/components/Forms/AccountForm";

function AccountsPageInner() {
  const { t } = useTranslation("common");
  const { modalOpen, closeModal, editing } = useContext(AccountsContext);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-charcoal dark:text-white">{t("accounts_title")}</h2>
        <p className="text-sm text-steelGray dark:text-gray-300">{t("accounts_subtitle")}</p>
      </div>

      <Card className="!bg-white !border-gray-200 dark:!bg-gray-900 dark:!border-gray-700">
        <AccountsTable />
      </Card>

      <CenteredModal
        open={ modalOpen }
        onClose={ closeModal }
        size="lg"
        title={editing ? t("edit_account") : t("create_account")}
      >
        <AccountForm/>
      </CenteredModal>
    </div>
  );
}

export function AccountsPage() {
  return (
    <AccountsProvider>
      <AccountsPageInner />
    </AccountsProvider>
  );
}