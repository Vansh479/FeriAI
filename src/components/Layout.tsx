import { useState, useEffect, type ReactNode } from 'react';
import {
  LayoutDashboard,
  MessageSquare,
  LineChart,
  Wallet,
  Settings,
  Menu,
  X,
  Moon,
  Sun,
  PanelLeftClose,
  PanelLeft,
} from 'lucide-react';

interface NavItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '#' },
  { label: 'Chat', icon: MessageSquare, href: '#' },
  { label: 'Analytics', icon: LineChart, href: '#' },
  { label: 'Portfolio', icon: Wallet, href: '#' },
  { label: 'Settings', icon: Settings, href: '#' },
];

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark =
      localStorage.getItem('theme') === 'dark' ||
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setDarkMode(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  const closeMobileSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-primary flex">
      {/* Sidebar overlay (mobile) */}
      <div
        className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        aria-hidden={!sidebarOpen}
        onClick={closeMobileSidebar}
        style={{
          visibility: sidebarOpen ? 'visible' : 'hidden',
          opacity: sidebarOpen ? 1 : 0,
          transition: 'visibility 0.2s, opacity 0.2s',
        }}
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 lg:w-20 xl:w-64
          bg-secondary dark:bg-secondary border-r border-slate-200 dark:border-slate-700
          flex flex-col
          transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${sidebarCollapsed ? 'lg:w-20' : 'lg:w-20 xl:w-64'}
        `}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200 dark:border-slate-700 shrink-0">
          <span className={`font-semibold text-accent truncate ${sidebarCollapsed ? 'xl:inline' : 'lg:hidden xl:inline'}`}>
            Finance Chat
          </span>
          <button
            type="button"
            onClick={closeMobileSidebar}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map(({ label, icon: Icon, href }) => (
            <a
              key={label}
              href={href}
              onClick={closeMobileSidebar}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 hover:text-accent dark:hover:text-accent transition-colors"
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className={`truncate ${sidebarCollapsed ? 'lg:hidden' : 'lg:hidden xl:inline'}`}>
                {label}
              </span>
            </a>
          ))}
        </nav>
        <div className="p-3 border-t border-slate-200 dark:border-slate-700 hidden lg:block">
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 hover:text-accent transition-colors"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <PanelLeft className="w-5 h-5 shrink-0" /> : <PanelLeftClose className="w-5 h-5 shrink-0" />}
            <span className={`truncate ${sidebarCollapsed ? 'lg:hidden' : 'xl:inline lg:hidden'}`}>Collapse</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-16 px-4 flex items-center justify-between bg-white dark:bg-secondary border-b border-slate-200 dark:border-slate-700 shrink-0">
          <button
            type="button"
            onClick={() => setSidebarOpen((o) => !o)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
            aria-label="Toggle menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex-1 lg:flex-none" />
          <button
            type="button"
            onClick={toggleDarkMode}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 transition-colors"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </header>

        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
