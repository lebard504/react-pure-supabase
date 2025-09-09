import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Sidebar as FbSidebar } from "flowbite-react";
import { HiChartPie, HiCollection, HiCreditCard, HiTag, HiLogout } from "react-icons/hi";
import { ROUTES } from "@/routes";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/hooks/useAuth";

type Props = { variant?: "desktop" | "mobile"; onNavigate?: () => void };

const sidebarTheme = {
  root: {
    base: "h-full !bg-mintGreen dark:!bg-deepNavy",
    inner: "h-full overflow-y-auto overflow-x-hidden !bg-mintGreen dark:!bg-deepNavy !rounded-none px-3 py-4",
  },
  item: {
    base: "flex items-center justify-start rounded-lg p-2 text-base font-normal text-charcoal dark:text-gray-200 hover:!bg-mintGreen/60 dark:hover:bg-gray-700",
    active: "!bg-softSilver !text-charcoal dark:!bg-gray-700 dark:!text-white",
    icon: { base: "h-6 w-6 flex-shrink-0 text-charcoal/70 dark:text-gray-300 transition duration-75 group-hover:text-charcoal dark:group-hover:text-white" },
  },
};

export function AppSidebar({ variant = "desktop", onNavigate }: Props) {
  const { pathname } = useLocation();
  const { t } = useTranslation("common");
  const { logout } = useAuth();
  const Item = FbSidebar.Item as any;

  const Container: React.FC<{ children: React.ReactNode }> = ({ children }) =>
    variant === "desktop" ? (
      <aside className="fixed top-0 left-0 z-30 h-screen w-64 bg-mintGreen  dark:bg-deepNavy">{children}</aside>
    ) : (
      <div className="w-72 bg-mintGreen dark:bg-deepNavy">{children}</div>
    );

  return (
    <Container>
      <div className="flex h-16 md:h-20 items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="140" height="40" viewBox="0 0 200 60">
          <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="36" fontWeight="bold" className="fill-deepNavy dark:fill-softSilver">FINLY</text>
        </svg>
      </div>

      <div className="flex flex-col h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)]">
        <FbSidebar aria-label="Sidebar" theme={sidebarTheme as any} className="flex-1 bg-mintGreen dark:bg-deepNavy">
          <FbSidebar.Items>
            <FbSidebar.ItemGroup className="mt-2 space-y-2 border-0 pt-0 dark:border-0">
              <Item as={Link} to={ROUTES.dashboard.base} icon={HiChartPie} active={pathname.startsWith(ROUTES.dashboard.base)} onClick={onNavigate}>
                {t("dashboard")}
              </Item>
              <Item as={Link} to={ROUTES.movements.base} icon={HiCollection} active={pathname.startsWith(ROUTES.movements.base)} onClick={onNavigate}>
                {t("movements")}
              </Item>
              <Item as={Link} to={ROUTES.accounts.base} icon={HiCreditCard} active={pathname.startsWith(ROUTES.accounts.base)} onClick={onNavigate}>
                {t("accounts")}
              </Item>
              <Item as={Link} to={ROUTES.categories.base} icon={HiTag} active={pathname.startsWith(ROUTES.categories.base)} onClick={onNavigate}>
                {t("categories")}
              </Item>
            </FbSidebar.ItemGroup>
          </FbSidebar.Items>
        </FbSidebar>

        <div className="mt-auto border-t border-softSilver/60 dark:border-gray-700 px-3 py-4">
          <button
            type="button"
            onClick={() => logout()}
            className="w-full text-left flex items-center gap-3 rounded-lg p-2 text-base font-normal text-charcoal dark:text-softSilver hover:bg-mintGreen/60 dark:hover:bg-gray-700"
          >
            <HiLogout className="h-6 w-6 text-charcoal/70 dark:text-softSilver/70" />
            <span>{t("logout")}</span>
          </button>
        </div>
      </div>
    </Container>
  );
}