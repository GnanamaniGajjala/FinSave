/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppProvider, useApp } from './context/AppContext';
import { AuthScreen } from './components/auth/AuthScreen';
import { AppShell } from './components/layout/AppShell';
import { DashboardView } from './components/views/DashboardView';
import { IncomeView } from './components/views/IncomeView';
import { SavingsEngineView } from './components/views/SavingsEngineView';
import { GoalsView } from './components/views/GoalsView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { NotificationsView } from './components/views/NotificationsView';
import { LiteracyView } from './components/views/LiteracyView';
import { ProfileView } from './components/views/ProfileView';

function FinSaveRouter() {
  const { user, route } = useApp();

  if (!user) {
    return <AuthScreen />;
  }

  const renderView = () => {
    switch (route) {
      case 'income':
        return <IncomeView />;
      case 'engine':
        return <SavingsEngineView />;
      case 'goals':
        return <GoalsView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'notifications':
        return <NotificationsView />;
      case 'literacy':
        return <LiteracyView />;
      case 'profile':
        return <ProfileView />;
      case 'dashboard':
      default:
        return <DashboardView />;
    }
  };

  return <AppShell>{renderView()}</AppShell>;
}

export default function App() {
  return (
    <AppProvider>
      <FinSaveRouter />
    </AppProvider>
  );
}
