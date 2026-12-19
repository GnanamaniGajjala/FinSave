import React, { useState } from 'react';
import {
  BarChart3,
  Bell,
  BookOpen,
  Calculator,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Target,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { NavRoute } from '../../types/finsave';
import { LanguageSwitcher, ToastContainer } from '../ui/SharedUI';

interface NavItem {
  id: NavRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, route, setRoute, t, summary, data, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { id: 'dashboard', label: t.nav_dashboard, icon: LayoutDashboard },
    { id: 'income', label: t.nav_income, icon: Wallet },
    {
      id: 'engine',
      label: t.nav_engine,
      icon: Calculator,
      badge: data.pendingSuggestion ? 1 : undefined,
    },
    { id: 'goals', label: t.nav_goals, icon: Target },
    { id: 'analytics', label: t.nav_analytics, icon: BarChart3 },
    {
      id: 'notifications',
      label: t.nav_notifications,
      icon: Bell,
      badge: summary.unreadNotifications > 0 ? summary.unreadNotifications : undefined,
    },
    { id: 'literacy', label: t.nav_literacy, icon: BookOpen },
    { id: 'profile', label: t.nav_profile, icon: User },
  ];

  const activeNav = navItems.find((n) => n.id === route) ?? navItems[0];

  const handleNavigate = (target: NavRoute) => {
    setRoute(target);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F9F7] text-[#11221A] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[#DCE6DF] z-30">
        <div className="h-16 px-6 flex items-center border-b border-[#E7EFEA]">
          <button
            type="button"
            onClick={() => handleNavigate('dashboard')}
            className="text-xl font-bold tracking-tight text-[#0E7A4B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.appName}
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors min-h-[44px] cursor-pointer ${
                  active
                    ? 'bg-[#E8F5EE] text-[#0B5E3A]'
                    : 'text-[#4C6156] hover:bg-[#F6F9F7] hover:text-[#11221A]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 ${
                      active ? 'text-[#0E7A4B]' : 'text-[#6A7E73]'
                    }`}
                  />
                  <span className="truncate whitespace-nowrap">{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="text-xs font-semibold tabular-nums text-[#0E7A4B] shrink-0">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#E7EFEA] space-y-3">
          <LanguageSwitcher compact />
          <div className="pt-2 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#11221A] truncate">{user?.name}</p>
              <p className="text-xs text-[#6A7E73] truncate">{t.simulatedShort}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              title={t.nav_logout}
              aria-label={t.nav_logout}
              className="p-2 rounded-lg text-[#4C6156] hover:bg-[#EEF4F0] hover:text-[#11221A] transition-colors shrink-0 cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#11221A]/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full flex flex-col border-r border-[#DCE6DF]">
            <div className="h-16 px-5 flex items-center justify-between border-b border-[#E7EFEA]">
              <span className="text-lg font-bold tracking-tight text-[#0E7A4B]">
                {t.appName}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-lg text-[#4C6156] hover:bg-[#EEF4F0] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg text-sm font-medium min-h-[46px] cursor-pointer ${
                      active
                        ? 'bg-[#E8F5EE] text-[#0B5E3A]'
                        : 'text-[#4C6156] hover:bg-[#F6F9F7]'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon className="w-5 h-5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span className="text-xs font-semibold tabular-nums text-[#0E7A4B]">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-[#E7EFEA] space-y-3">
              <LanguageSwitcher compact />
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  logout();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-[#4C6156] hover:bg-[#EEF4F0] rounded-lg min-h-[44px] cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t.nav_logout}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-[#DCE6DF] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#4C6156] hover:bg-[#EEF4F0] min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-[#6A7E73] whitespace-nowrap">{t.appName}</span>
              <span className="hidden sm:inline text-[#C7D7CD]" aria-hidden="true">/</span>
              <span className="font-semibold text-[#11221A] truncate">{activeNav.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {route !== 'income' && (
              <button
                type="button"
                onClick={() => handleNavigate('income')}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg transition-colors min-h-[40px] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{t.dash_quick_checkin}</span>
                <span className="sm:hidden">{t.btn_save}</span>
              </button>
            )}
          </div>
        </header>

        {/* Page Viewport */}
        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Quiet simulated-only banner */}
          <p className="mb-5 text-xs text-[#4C6156] leading-relaxed">
            {t.simulatedNotice}
          </p>
          {children}
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
