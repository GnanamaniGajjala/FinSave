import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createEmptyData, createSeedDemoData } from '../data/seedData';
import { getGoalDisplayName, TRANSLATIONS, type Translations } from '../data/translations';
import {
  DEMO_USER_ID,
  getDemoUser,
  loadAccounts,
  loadLanguage,
  loadSessionUser,
  loadUserData,
  saveAccounts,
  saveLanguage,
  saveSessionUser,
  saveUserData,
} from '../services/storage';
import type {
  AppNotification,
  FinSaveData,
  GoalContribution,
  GoalIconKey,
  IncomeCategory,
  IncomeEntry,
  LanguageCode,
  NavRoute,
  NotificationType,
  SavingsAction,
  SavingsGoal,
  SavingsRecord,
  ToastMessage,
  UserProfile,
} from '../types/finsave';
import { formatINR, generateId, getTodayISO } from '../utils/format';
import { generateAdaptiveSuggestion } from '../utils/savingsEngine';

interface ComputedSummary {
  totalIncome: number;
  totalSavings: number;
  latestWeekIncome: number;
  latestWeekSavings: number;
  allocatedToGoals: number;
  unallocatedSavings: number;
  unreadNotifications: number;
  goalSavedMap: Record<string, number>;
}

interface AuthResult {
  ok: boolean;
  errorKey?: keyof Translations;
}

interface AppContextValue {
  user: UserProfile | null;
  language: LanguageCode;
  t: Translations;
  route: NavRoute;
  data: FinSaveData;
  summary: ComputedSummary;
  toasts: ToastMessage[];

  setLanguage: (lang: LanguageCode) => void;
  setRoute: (route: NavRoute) => void;
  dismissToast: (id: string) => void;
  pushToast: (message: string, type?: ToastMessage['type']) => void;

  // Auth
  login: (email: string, password: string) => AuthResult;
  signup: (payload: {
    name: string;
    email: string;
    password: string;
    occupation: string;
  }) => AuthResult;
  demoLogin: () => void;
  logout: () => void;
  updateProfile: (updates: Partial<Pick<UserProfile, 'name' | 'occupation' | 'location'>>) => void;

  // Income CRUD
  addIncome: (payload: {
    amount: number;
    source: string;
    weekDate: string;
    category: IncomeCategory;
    notes: string;
  }) => void;
  updateIncome: (
    id: string,
    payload: {
      amount: number;
      source: string;
      weekDate: string;
      category: IncomeCategory;
      notes: string;
    }
  ) => void;
  deleteIncome: (id: string) => void;

  // Adaptive savings actions
  resolveSuggestion: (payload: {
    action: SavingsAction;
    amount: number;
    goalId?: string | null;
    note?: string;
  }) => void;
  dismissPendingSuggestion: () => void;

  // Goals CRUD
  addGoal: (payload: {
    customName: string;
    targetAmount: number;
    icon: GoalIconKey;
    description?: string;
  }) => void;
  updateGoal: (
    id: string,
    payload: {
      customName?: string;
      targetAmount: number;
      icon: GoalIconKey;
      description?: string;
    }
  ) => void;
  deleteGoal: (id: string) => void;
  addContribution: (payload: {
    goalId: string;
    amount: number;
    note: string;
    date?: string;
  }) => boolean;
  deleteContribution: (id: string) => void;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;
  clearAllNotifications: () => void;

  // Demo Data management
  resetDemoData: () => void;
  clearAllData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function makeNotification(
  type: NotificationType,
  titleKey: string,
  messageKey: string,
  params: Record<string, string | number>
): AppNotification {
  return {
    id: generateId('not'),
    type,
    titleKey,
    messageKey,
    params,
    read: false,
    createdAt: new Date().toISOString(),
  };
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() => loadLanguage());
  const [user, setUser] = useState<UserProfile | null>(() => loadSessionUser());
  const [route, setRoute] = useState<NavRoute>('dashboard');
  const [data, setData] = useState<FinSaveData>(() => {
    const initialUser = loadSessionUser();
    if (!initialUser) return createEmptyData();
    return loadUserData(initialUser.id, initialUser.isDemo);
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const t = TRANSLATIONS[language];

  // Persist user data whenever it changes
  useEffect(() => {
    if (user) {
      saveUserData(user.id, data);
    }
  }, [user, data]);

  // Keep <html lang> synced
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'success') => {
      const id = generateId('toast');
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3600);
    },
    []
  );

  const setLanguage = useCallback(
    (lang: LanguageCode) => {
      setLanguageState(lang);
      saveLanguage(lang);
      setUser((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, preferredLanguage: lang };
        saveSessionUser(updated);
        return updated;
      });
    },
    []
  );

  const login = useCallback(
    (email: string, password: string): AuthResult => {
      const trimmedEmail = email.trim().toLowerCase();
      if (!trimmedEmail || !password) return { ok: false, errorKey: 'auth_err_required' };
      const accounts = loadAccounts();
      const found = accounts.find(
        (acc) => acc.email.toLowerCase() === trimmedEmail && acc.password === password
      );
      if (!found) return { ok: false, errorKey: 'auth_err_invalid' };
      saveSessionUser(found);
      setUser(found);
      setLanguageState(found.preferredLanguage ?? language);
      setData(loadUserData(found.id, found.isDemo));
      setRoute('dashboard');
      return { ok: true };
    },
    [language]
  );

  const signup = useCallback(
    (payload: {
      name: string;
      email: string;
      password: string;
      occupation: string;
    }): AuthResult => {
      const name = payload.name.trim();
      const email = payload.email.trim().toLowerCase();
      const password = payload.password;
      const occupation = payload.occupation.trim() || 'Independent Worker';

      if (!name || !email || !password) return { ok: false, errorKey: 'auth_err_required' };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, errorKey: 'auth_err_email' };
      if (password.length < 4) return { ok: false, errorKey: 'auth_err_password' };

      const accounts = loadAccounts();
      if (accounts.some((a) => a.email.toLowerCase() === email)) {
        return { ok: false, errorKey: 'auth_err_exists' };
      }

      const newUser: UserProfile = {
        id: generateId('usr'),
        name,
        email,
        password,
        occupation,
        location: '',
        preferredLanguage: language,
        isDemo: false,
        createdAt: new Date().toISOString(),
      };

      saveAccounts([...accounts, newUser]);
      saveSessionUser(newUser);
      const initialData = createEmptyData();
      saveUserData(newUser.id, initialData);
      setUser(newUser);
      setData(initialData);
      setRoute('dashboard');
      return { ok: true };
    },
    [language]
  );

  const demoLogin = useCallback(() => {
    const demoUser = getDemoUser(language);
    demoUser.id = DEMO_USER_ID;
    saveSessionUser(demoUser);
    const loaded = loadUserData(DEMO_USER_ID, true);
    setUser(demoUser);
    setData(loaded);
    setRoute('dashboard');
  }, [language]);

  const logout = useCallback(() => {
    saveSessionUser(null);
    setUser(null);
    setRoute('dashboard');
  }, []);

  const updateProfile = useCallback(
    (updates: Partial<Pick<UserProfile, 'name' | 'occupation' | 'location'>>) => {
      setUser((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, ...updates };
        saveSessionUser(updated);
        return updated;
      });
      pushToast(t.toast_profile_saved, 'success');
    },
    [pushToast, t.toast_profile_saved]
  );

  const addIncome = useCallback(
    (payload: {
      amount: number;
      source: string;
      weekDate: string;
      category: IncomeCategory;
      notes: string;
    }) => {
      const now = new Date().toISOString();
      const entry: IncomeEntry = {
        id: generateId('inc'),
        amount: Math.round(payload.amount),
        source: payload.source.trim(),
        weekDate: payload.weekDate,
        category: payload.category,
        notes: payload.notes.trim(),
        createdAt: now,
        updatedAt: now,
      };

      setData((prev) => {
        const nextEntries = [...prev.incomeEntries, entry].sort((a, b) =>
          a.weekDate.localeCompare(b.weekDate)
        );
        const suggestion = generateAdaptiveSuggestion({
          incomeEntryId: entry.id,
          weekDate: entry.weekDate,
          incomeAmount: entry.amount,
          source: entry.source,
          history: prev.incomeEntries,
        });
        const incomeNotif = makeNotification('income', 'notif_income_title', 'notif_income_msg', {
          amount: formatINR(entry.amount),
          source: entry.source,
        });
        const sugNotif = makeNotification(
          'suggestion',
          'notif_suggestion_title',
          'notif_suggestion_msg',
          {
            suggested: formatINR(suggestion.suggestedAmount),
            income: formatINR(entry.amount),
          }
        );

        return {
          ...prev,
          incomeEntries: nextEntries,
          pendingSuggestion: suggestion,
          notifications: [sugNotif, incomeNotif, ...prev.notifications],
        };
      });

      pushToast(t.toast_income_added, 'success');
      setRoute('engine');
    },
    [pushToast, t.toast_income_added]
  );

  const updateIncome = useCallback(
    (
      id: string,
      payload: {
        amount: number;
        source: string;
        weekDate: string;
        category: IncomeCategory;
        notes: string;
      }
    ) => {
      setData((prev) => {
        const updatedEntries = prev.incomeEntries
          .map((item) =>
            item.id === id
              ? {
                  ...item,
                  amount: Math.round(payload.amount),
                  source: payload.source.trim(),
                  weekDate: payload.weekDate,
                  category: payload.category,
                  notes: payload.notes.trim(),
                  updatedAt: new Date().toISOString(),
                }
              : item
          )
          .sort((a, b) => a.weekDate.localeCompare(b.weekDate));

        const updatedPending =
          prev.pendingSuggestion && prev.pendingSuggestion.incomeEntryId === id
            ? generateAdaptiveSuggestion({
                incomeEntryId: id,
                weekDate: payload.weekDate,
                incomeAmount: Math.round(payload.amount),
                source: payload.source.trim(),
                history: updatedEntries,
                excludeEntryId: id,
              })
            : prev.pendingSuggestion;

        // Also update linked savings record's incomeAmount & weekDate for chart accuracy
        const updatedSavings = prev.savingsRecords.map((rec) =>
          rec.incomeEntryId === id
            ? { ...rec, incomeAmount: Math.round(payload.amount), weekDate: payload.weekDate }
            : rec
        );

        return {
          ...prev,
          incomeEntries: updatedEntries,
          savingsRecords: updatedSavings,
          pendingSuggestion: updatedPending,
        };
      });
      pushToast(t.toast_income_updated, 'success');
    },
    [pushToast, t.toast_income_updated]
  );

  const deleteIncome = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        incomeEntries: prev.incomeEntries.filter((item) => item.id !== id),
        savingsRecords: prev.savingsRecords.map((rec) =>
          rec.incomeEntryId === id ? { ...rec, incomeEntryId: null } : rec
        ),
        pendingSuggestion:
          prev.pendingSuggestion?.incomeEntryId === id ? null : prev.pendingSuggestion,
      }));
      pushToast(t.toast_income_deleted, 'info');
    },
    [pushToast, t.toast_income_deleted]
  );

  const resolveSuggestion = useCallback(
    (payload: {
      action: SavingsAction;
      amount: number;
      goalId?: string | null;
      note?: string;
    }) => {
      const safeAmount = payload.action === 'skipped' ? 0 : Math.max(0, Math.round(payload.amount));

      setData((prev) => {
        const pending = prev.pendingSuggestion;
        if (!pending) return prev;

        const recordId = generateId('sav');
        const newRecord: SavingsRecord = {
          id: recordId,
          incomeEntryId: pending.incomeEntryId,
          weekDate: pending.weekDate,
          incomeAmount: pending.incomeAmount,
          suggestedAmount: pending.suggestedAmount,
          savedAmount: safeAmount,
          action: payload.action,
          classification: pending.classification,
          goalId: safeAmount > 0 ? payload.goalId ?? null : null,
          note: payload.note?.trim() ?? '',
          createdAt: new Date().toISOString(),
        };

        const nextContributions = [...prev.contributions];
        const nextNotifications = [...prev.notifications];

        if (payload.action === 'skipped') {
          nextNotifications.unshift(
            makeNotification('skip', 'notif_skip_title', 'notif_skip_msg', {
              amount: formatINR(pending.incomeAmount),
            })
          );
        } else if (safeAmount > 0 && payload.goalId) {
          const targetGoal = prev.goals.find((g) => g.id === payload.goalId);
          if (targetGoal) {
            const contrib: GoalContribution = {
              id: generateId('con'),
              goalId: targetGoal.id,
              amount: safeAmount,
              date: pending.weekDate,
              note: payload.note?.trim() || `${pending.source}`,
              savingsRecordId: recordId,
              createdAt: new Date().toISOString(),
            };
            nextContributions.unshift(contrib);
            nextNotifications.unshift(
              makeNotification('goal', 'notif_goal_title', 'notif_goal_msg', {
                amount: formatINR(safeAmount),
                goal: getGoalDisplayName(targetGoal, t),
              })
            );
          }
        }

        return {
          ...prev,
          savingsRecords: [...prev.savingsRecords, newRecord].sort((a, b) =>
            a.weekDate.localeCompare(b.weekDate)
          ),
          contributions: nextContributions,
          notifications: nextNotifications,
          pendingSuggestion: null,
        };
      });

      if (payload.action === 'skipped') {
        pushToast(t.toast_savings_skipped, 'info');
      } else if (payload.action === 'modified') {
        pushToast(t.toast_savings_modified, 'success');
      } else {
        pushToast(t.toast_savings_accepted, 'success');
      }
      setRoute('dashboard');
    },
    [pushToast, t]
  );

  const dismissPendingSuggestion = useCallback(() => {
    setData((prev) => ({ ...prev, pendingSuggestion: null }));
  }, []);

  const addGoal = useCallback(
    (payload: {
      customName: string;
      targetAmount: number;
      icon: GoalIconKey;
      description?: string;
    }) => {
      const goal: SavingsGoal = {
        id: generateId('goal'),
        customName: payload.customName.trim(),
        targetAmount: Math.round(payload.targetAmount),
        icon: payload.icon,
        isDefault: false,
        description: payload.description?.trim() ?? '',
        createdAt: new Date().toISOString(),
      };
      setData((prev) => ({
        ...prev,
        goals: [...prev.goals, goal],
      }));
      pushToast(t.toast_goal_created, 'success');
    },
    [pushToast, t.toast_goal_created]
  );

  const updateGoal = useCallback(
    (
      id: string,
      payload: {
        customName?: string;
        targetAmount: number;
        icon: GoalIconKey;
        description?: string;
      }
    ) => {
      setData((prev) => ({
        ...prev,
        goals: prev.goals.map((g) =>
          g.id === id
            ? {
                ...g,
                customName:
                  payload.customName !== undefined ? payload.customName.trim() : g.customName,
                targetAmount: Math.round(payload.targetAmount),
                icon: payload.icon,
                description: payload.description?.trim() ?? g.description,
              }
            : g
        ),
      }));
      pushToast(t.toast_goal_updated, 'success');
    },
    [pushToast, t.toast_goal_updated]
  );

  const deleteGoal = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        goals: prev.goals.filter((g) => g.id !== id),
        contributions: prev.contributions.filter((c) => c.goalId !== id),
      }));
      pushToast(t.toast_goal_deleted, 'info');
    },
    [pushToast, t.toast_goal_deleted]
  );

  const summary = useMemo<ComputedSummary>(() => {
    const totalIncome = data.incomeEntries.reduce((sum, e) => sum + e.amount, 0);
    const totalSavings = data.savingsRecords.reduce((sum, r) => sum + r.savedAmount, 0);

    const sortedIncome = [...data.incomeEntries].sort((a, b) =>
      b.weekDate.localeCompare(a.weekDate)
    );
    const latestDate = sortedIncome[0]?.weekDate;
    const latestWeekIncome = latestDate
      ? data.incomeEntries
          .filter((e) => e.weekDate === latestDate)
          .reduce((sum, e) => sum + e.amount, 0)
      : 0;

    const sortedSavings = [...data.savingsRecords].sort((a, b) =>
      b.weekDate.localeCompare(a.weekDate)
    );
    const latestSavingsDate = latestDate ?? sortedSavings[0]?.weekDate;
    const latestWeekSavings = latestSavingsDate
      ? data.savingsRecords
          .filter((r) => r.weekDate === latestSavingsDate)
          .reduce((sum, r) => sum + r.savedAmount, 0)
      : 0;

    const validGoalIds = new Set(data.goals.map((g) => g.id));
    const goalSavedMap: Record<string, number> = {};
    let allocatedToGoals = 0;

    for (const c of data.contributions) {
      if (validGoalIds.has(c.goalId)) {
        goalSavedMap[c.goalId] = (goalSavedMap[c.goalId] ?? 0) + c.amount;
        allocatedToGoals += c.amount;
      }
    }

    const unallocatedSavings = Math.max(0, totalSavings - allocatedToGoals);
    const unreadNotifications = data.notifications.filter((n) => !n.read).length;

    return {
      totalIncome,
      totalSavings,
      latestWeekIncome,
      latestWeekSavings,
      allocatedToGoals,
      unallocatedSavings,
      unreadNotifications,
      goalSavedMap,
    };
  }, [data]);

  const addContribution = useCallback(
    (payload: { goalId: string; amount: number; note: string; date?: string }): boolean => {
      const amount = Math.round(payload.amount);
      if (amount <= 0) return false;
      if (amount > summary.unallocatedSavings) {
        return false;
      }
      setData((prev) => {
        const goal = prev.goals.find((g) => g.id === payload.goalId);
        if (!goal) return prev;
        const contrib: GoalContribution = {
          id: generateId('con'),
          goalId: payload.goalId,
          amount,
          date: payload.date || getTodayISO(),
          note: payload.note.trim(),
          createdAt: new Date().toISOString(),
        };
        const notif = makeNotification('goal', 'notif_goal_title', 'notif_goal_msg', {
          amount: formatINR(amount),
          goal: getGoalDisplayName(goal, t),
        });
        return {
          ...prev,
          contributions: [contrib, ...prev.contributions],
          notifications: [notif, ...prev.notifications],
        };
      });
      pushToast(t.toast_contrib_added, 'success');
      return true;
    },
    [pushToast, summary.unallocatedSavings, t]
  );

  const deleteContribution = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        contributions: prev.contributions.filter((c) => c.id !== id),
      }));
      pushToast(t.toast_contrib_removed, 'info');
    },
    [pushToast, t.toast_contrib_removed]
  );

  const markNotificationRead = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const deleteNotification = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => n.id !== id),
    }));
  }, []);

  const clearAllNotifications = useCallback(() => {
    setData((prev) => ({ ...prev, notifications: [] }));
  }, []);

  const resetDemoData = useCallback(() => {
    setData(createSeedDemoData());
    pushToast(t.toast_demo_reset, 'success');
  }, [pushToast, t.toast_demo_reset]);

  const clearAllData = useCallback(() => {
    setData(createEmptyData());
    pushToast(t.toast_data_cleared, 'info');
  }, [pushToast, t.toast_data_cleared]);

  const value: AppContextValue = {
    user,
    language,
    t,
    route,
    data,
    summary,
    toasts,
    setLanguage,
    setRoute,
    dismissToast,
    pushToast,
    login,
    signup,
    demoLogin,
    logout,
    updateProfile,
    addIncome,
    updateIncome,
    deleteIncome,
    resolveSuggestion,
    dismissPendingSuggestion,
    addGoal,
    updateGoal,
    deleteGoal,
    addContribution,
    deleteContribution,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    clearAllNotifications,
    resetDemoData,
    clearAllData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
