import { useContext } from "react";
import { Card } from "flowbite-react";
import { useTranslation } from "react-i18next";
import { CategoriesProvider } from "@/components/Categories";
import { CategoriesContext } from "@/components/Contexts/CategoriesContext";
import { CategoriesTable } from "@/components/Categories/CategoriesTable";
import { CenteredModal } from "@/components/CenteredModal";
import { CategoryForm } from "@/components/Forms/CategoryForm/CategoryForm";

function CategoriesPageInner() {
  const { t } = useTranslation("common");
  const { modalOpen, closeModal, editing } = useContext(CategoriesContext);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-charcoal dark:text-white">{t("categories_title")}</h2>
        <p className="text-sm text-steelGray dark:text-gray-300">{t("categories_subtitle")}</p>
      </div>

      <Card className="!bg-white !border-gray-200 dark:!bg-gray-900 dark:!border-gray-700">
        <CategoriesTable />
      </Card>

      <CenteredModal
        open={modalOpen}
        onClose={closeModal}
        size="lg"
        title={editing ? t("edit_category") : t("create_category")}
      >
        <CategoryForm />
      </CenteredModal>
    </div>
  );
}

export function CategoriesPage() {
  return (
    <CategoriesProvider>
      <CategoriesPageInner />
    </CategoriesProvider>
  );
}