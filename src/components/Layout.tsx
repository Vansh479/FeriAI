import { useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Plus, Menu, X, User } from 'lucide-react';

const PREVIOUS_CHATS = [
  'Index funds vs cash',
  'Emergency fund basics',
  'Portfolio allocation',
];

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);
  const isChat = location.pathname === '/';

  return (
    <div className="min-h-screen bg-gpt-dark flex">
      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        aria-hidden={!sidebarOpen}
        onClick={closeSidebar}
        style={{
          visibility: sidebarOpen ? 'visible' : 'hidden',
          opacity: sidebarOpen ? 1 : 0,
          transition: 'visibility 0.2s, opacity 0.2s',
        }}
      />

      {/* Sidebar - fixed 260px */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-[260px] shrink-0 flex flex-col
          bg-gpt-sidebar
          transition-transform duration-200 ease-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* New Chat button */}
        <div className="p-3">
          <button
            type="button"
            onClick={() => {
              navigate('/');
              closeSidebar();
            }}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md border border-gray-600 hover:bg-gray-700/50 text-gray-300 hover:text-gray-100 transition-colors"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>New Chat</span>
          </button>
        </div>

        {/* Previous Chats */}
        <div className="flex-1 overflow-y-auto px-2 min-h-0">
          <p className="px-2 py-1 text-xs font-medium text-gray-500 uppercase tracking-wider">
            Previous Chats
          </p>
          <ul className="space-y-0.5 py-1">
            {PREVIOUS_CHATS.map((title) => (
              <li key={title}>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/');
                    closeSidebar();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-md text-sm text-gray-300 hover:bg-gray-700/50 hover:text-gray-100 truncate transition-colors"
                >
                  {title}
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              navigate('/watchlist');
              closeSidebar();
            }}
            className={`w-full text-left px-3 py-2.5 rounded-md text-sm truncate transition-colors mt-1 ${
              location.pathname === '/watchlist'
                ? 'bg-gray-700/50 text-gray-100'
                : 'text-gray-300 hover:bg-gray-700/50 hover:text-gray-100'
            }`}
          >
            Watchlist
          </button>
        </div>

        {/* User profile - bottom */}
        <div className="p-3 border-t border-gray-700">
          <button
            type="button"
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md hover:bg-gray-700/50 text-gray-300 hover:text-gray-100 transition-colors"
            aria-label="User profile"
          >
            <div className="w-8 h-8 rounded-md bg-gray-600 flex items-center justify-center shrink-0">
              <User className="w-4 h-4" />
            </div>
            <span className="text-sm truncate">User</span>
          </button>
        </div>

        <button
          type="button"
          onClick={closeSidebar}
          className="lg:hidden absolute top-3 right-3 p-1.5 rounded-md text-gray-400 hover:bg-gray-700 hover:text-gray-200"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </aside>

      {/* Main content - gpt-dark */}
      <div className="flex-1 flex flex-col min-w-0">
        {!isChat && (
          <header className="shrink-0 h-14 px-4 flex items-center border-b border-gray-700 bg-gpt-dark">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-md text-gray-400 hover:bg-gray-700 hover:text-gray-200"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </header>
        )}
        {isChat && (
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden fixed top-3 left-3 z-30 p-2 rounded-md text-gray-400 hover:bg-gray-700/80 hover:text-gray-200 transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <main className="flex-1 overflow-auto flex flex-col">
          {children}
        </main>
      </div>
    </div>
  );
}
