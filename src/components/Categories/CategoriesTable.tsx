import { useContext } from "react";
import { Table, Button, Tooltip } from "flowbite-react";
import { HiPencil, HiTrash, HiPlus } from "react-icons/hi";
import { CategoriesContext } from "@/components/Contexts/CategoriesContext";
import { useTranslation } from "react-i18next";

export function CategoriesTable() {
  const { t } = useTranslation("common");
  const { data, setEditing, openModal, deleteCategory } = useContext(CategoriesContext);

  return (
    <div className="rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <span className="text-sm text-steelGray dark:text-gray-300">{t("categories_list")}</span>
        <Button
          size="md"
          className="bg-deepNavy hover:bg-[#374151] text-softSilver focus:ring-4 focus:ring-deepNavy/30 px-4 py-2"
          onClick={() => {
            setEditing(null);
            openModal();
          }}
        >
          <HiPlus className="mr-2 h-5 w-5" />
          {t("create")}
        </Button>
      </div>

      <div className="hidden md:block overflow-x-auto">
        <Table className="!bg-transparent min-w-full">
          <Table.Head className="!bg-transparent border-b border-gray-200 dark:border-gray-700">
            <Table.HeadCell className="!bg-transparent">{t("name")}</Table.HeadCell>
            <Table.HeadCell className="!bg-transparent">{t("type")}</Table.HeadCell>
            <Table.HeadCell className="!bg-transparent">{t("created_at")}</Table.HeadCell>
            <Table.HeadCell className="!bg-transparent text-right">{t("actions")}</Table.HeadCell>
          </Table.Head>

          <Table.Body className="divide-y divide-gray-200 dark:divide-gray-700">
            {data.map((cat) => (
              <Table.Row key={cat.id} className="!bg-transparent">
                <Table.Cell className="!bg-transparent">
                  <div className="flex items-center gap-2">
                    {cat.color ? <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: cat.color }} /> : null}
                    <span>{cat.name}</span>
                  </div>
                </Table.Cell>
                <Table.Cell className="!bg-transparent">{t(`category_kind.${cat.kind}`)}</Table.Cell>
                <Table.Cell className="!bg-transparent">{new Date(cat.created_at).toLocaleDateString()}</Table.Cell>
                <Table.Cell className="!bg-transparent">
                  <div className="flex justify-end gap-2">
                    <Tooltip content={t("edit")}>
                      <Button
                        color="light"
                        size="xs"
                        aria-label={t("edit")}
                        title={t("edit")}
                        onClick={() => {
                          setEditing(cat);
                          openModal();
                        }}
                      >
                        <HiPencil className="h-4 w-4" />
                      </Button>
                    </Tooltip>
                    <Tooltip content={t("delete")}>
                      <Button
                        color="light"
                        size="xs"
                        aria-label={t("delete")}
                        title={t("delete")}
                        onClick={() => deleteCategory(cat.id)}
                      >
                        <HiTrash className="h-4 w-4" />
                      </Button>
                    </Tooltip>
                  </div>
                </Table.Cell>
              </Table.Row>
            ))}

            {data.length === 0 && (
              <Table.Row className="!bg-transparent">
                <Table.Cell colSpan={4} className="!bg-transparent">
                  <div className="py-8 text-center text-steelGray dark:text-gray-300">{t("no_data")}</div>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      <div className="md:hidden divide-y divide-gray-200 dark:divide-gray-700">
        {data.map((cat) => (
          <div key={cat.id} className="px-4 py-3 bg-white dark:bg-gray-900 text-charcoal dark:text-gray-100">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-medium flex items-center gap-2">
                  {cat.color ? <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: cat.color }} /> : null}
                  <span>{cat.name}</span>
                </div>
                <div className="mt-1 text-xs text-steelGray dark:text-gray-300">
                  {t("type")}: {t(`category_kind.${cat.kind}`)}
                </div>
                <div className="mt-1 text-xs text-steelGray dark:text-gray-300">
                  {t("created_at")}: {new Date(cat.created_at).toLocaleDateString()}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Tooltip content={t("edit")}>
                  <Button
                    color="light"
                    size="sm"
                    className="px-3 py-2"
                    onClick={() => {
                      setEditing(cat);
                      openModal();
                    }}
                  >
                    <HiPencil className="h-4 w-4" />
                  </Button>
                </Tooltip>
                <Tooltip content={t("delete")}>
                  <Button
                    color="light"
                    size="sm"
                    className="px-3 py-2"
                    onClick={() => deleteCategory(cat.id)}
                  >
                    <HiTrash className="h-4 w-4" />
                  </Button>
                </Tooltip>
              </div>
            </div>
          </div>
        ))}

        {data.length === 0 && (
          <div className="px-4 py-8 text-center text-steelGray dark:text-gray-300">{t("no_data")}</div>
        )}
      </div>
    </div>
  );
}