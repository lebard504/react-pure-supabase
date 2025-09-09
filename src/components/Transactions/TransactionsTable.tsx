import { useContext } from "react";
import { Table, Button, Tooltip } from "flowbite-react";
import { HiPencil, HiTrash, HiPlus } from "react-icons/hi";
import { useTranslation } from "react-i18next";
import { TransactionsContext } from "@/components/Contexts/TransactionsContext";

export function TransactionsTable() {
  const { t } = useTranslation("common");
  const { data, openModal, setEditing, deleteTransaction } = useContext(TransactionsContext);

  return (
    <div className="rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <span className="text-sm text-steelGray dark:text-gray-300">{t("transactions_list")}</span>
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
            <Table.HeadCell className="!bg-transparent">{t("description")}</Table.HeadCell>
            <Table.HeadCell className="!bg-transparent">{t("amount")}</Table.HeadCell>
            <Table.HeadCell className="!bg-transparent">{t("currency")}</Table.HeadCell>
            <Table.HeadCell className="!bg-transparent">{t("account")}</Table.HeadCell>
            <Table.HeadCell className="!bg-transparent">{t("category")}</Table.HeadCell>
            <Table.HeadCell className="!bg-transparent">{t("created_at")}</Table.HeadCell>
            <Table.HeadCell className="!bg-transparent text-right">{t("actions")}</Table.HeadCell>
          </Table.Head>

          <Table.Body className="divide-y divide-gray-200 dark:divide-gray-700">
            {data.map((tx) => (
              <Table.Row key={tx.id} className="!bg-transparent">
                <Table.Cell className="!bg-transparent">{tx.description}</Table.Cell>
                <Table.Cell className="!bg-transparent">
                  {new Intl.NumberFormat(undefined, { style: "currency", currency: tx.currency }).format(tx.amount)}
                </Table.Cell>
                <Table.Cell className="!bg-transparent">{tx.currency}</Table.Cell>
                <Table.Cell className="!bg-transparent">{tx.account?.name ?? "—"}</Table.Cell>
                <Table.Cell className="!bg-transparent">
                  {tx.category ? (
                    <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs ring-1 ring-inset ring-gray-300 dark:ring-gray-600" style={{ backgroundColor: tx.category.color ?? undefined }}>
                      {tx.category.name}
                    </span>
                  ) : "—"}
                </Table.Cell>
                <Table.Cell className="!bg-transparent">
                  {new Date(tx.created_at).toLocaleDateString()}
                </Table.Cell>
                <Table.Cell className="!bg-transparent">
                  <div className="flex justify-end gap-2">
                    <Tooltip content={t("edit")}>
                      <Button color="light" size="xs" onClick={() => { setEditing(tx); openModal(); }}>
                        <HiPencil className="h-4 w-4" />
                      </Button>
                    </Tooltip>
                    <Tooltip content={t("delete")}>
                      <Button color="light" size="xs" onClick={() => deleteTransaction(tx.id)}>
                        <HiTrash className="h-4 w-4" />
                      </Button>
                    </Tooltip>
                  </div>
                </Table.Cell>
              </Table.Row>
            ))}
            {data.length === 0 && (
              <Table.Row className="!bg-transparent">
                <Table.Cell colSpan={7} className="!bg-transparent">
                  <div className="py-8 text-center text-steelGray dark:text-gray-300">{t("no_data")}</div>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table>
      </div>

      <div className="md:hidden divide-y divide-gray-200 dark:divide-gray-700">
        {data.map((tx) => (
          <div key={tx.id} className="px-4 py-3 bg-white dark:bg-gray-900 text-charcoal dark:text-gray-100">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-medium">{tx.description}</div>
                <div className="mt-1 text-xs text-steelGray dark:text-gray-300">
                  {tx.account?.name ?? "—"} · {tx.category?.name ?? "—"}
                </div>
                <div className="mt-1 text-sm">
                  {new Intl.NumberFormat(undefined, { style: "currency", currency: tx.currency }).format(tx.amount)} {tx.currency}
                </div>
                <div className="mt-1 text-xs text-steelGray dark:text-gray-300">
                  {t("created_at")}: {new Date(tx.created_at).toLocaleDateString()}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Tooltip content={t("edit")}>
                  <Button color="light" size="sm" className="px-3 py-2" onClick={() => { setEditing(tx); openModal(); }}>
                    <HiPencil className="h-4 w-4" />
                  </Button>
                </Tooltip>
                <Tooltip content={t("delete")}>
                  <Button color="light" size="sm" className="px-3 py-2" onClick={() => deleteTransaction(tx.id)}>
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