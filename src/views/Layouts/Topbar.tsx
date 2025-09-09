import { Navbar, Dropdown, Avatar, Button } from 'flowbite-react';
import { HiUserCircle, HiMenu } from 'react-icons/hi';
import { LanguageSelect } from '@/components/LanguageSelect';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';

type Props = { onOpenMobile?: () => void };

export function AppTopbar({ onOpenMobile }: Props) {
  const { t } = useTranslation('common');
  const { logout } = useAuth();

  return (
    <Navbar
      fluid
      className="sticky top-0 z-20 h-16 border-b border-softSilver bg-white dark:bg-gray-900 rounded-none"
    >
      <Button color="light" className="md:hidden" onClick={onOpenMobile}>
        <HiMenu className="h-5 w-5" />
      </Button>

      <div className="px-2">
        <h1 className="text-lg md:text-xl font-semibold text-charcoal dark:text-white">
          {t('app_title')}
        </h1>
      </div>

      <div className="flex items-center gap-2 md:order-2 pr-2">
        <ThemeToggle />
        <LanguageSelect className="w-28" />
        <HiUserCircle className="h-7 w-7 text-charcoal dark:text-softSilver" />
        <Dropdown arrowIcon={false} inline label={<Avatar rounded />}>
          <Dropdown.Header>
            <span className="block text-sm text-charcoal dark:text-softSilver">
              usuario@demo.com
            </span>
            <span className="block truncate text-sm font-medium text-charcoal dark:text-softSilver">
              {t('account')}
            </span>
          </Dropdown.Header>
          <Dropdown.Item>{t('profile')}</Dropdown.Item>
          <Dropdown.Item>{t('preferences')}</Dropdown.Item>
          <Dropdown.Divider />
          <Dropdown.Item onClick={() => logout()}>
            {t('logout')}
          </Dropdown.Item>
        </Dropdown>
      </div>
    </Navbar>
  );
}