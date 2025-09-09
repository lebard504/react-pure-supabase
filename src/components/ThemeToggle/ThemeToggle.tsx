import { HiMoon, HiSun } from 'react-icons/hi';
import { useDarkMode } from '@/hooks/useDarkMode';

export function ThemeToggle({ className }: { className?: string }) {
  const { isDark, toggle } = useDarkMode();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className={`rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${className || ''}`}
    >
      {isDark ? <HiSun className="h-5 w-5 text-yellow-300" /> : <HiMoon className="h-5 w-5 text-gray-600" />}
    </button>
  );
}