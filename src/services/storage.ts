import { createEmptyData, createSeedDemoData } from '../data/seedData';
import type { FinSaveData, LanguageCode, UserProfile } from '../types/finsave';

const ACCOUNTS_KEY = 'finsave_accounts_v1';
const SESSION_KEY = 'finsave_session_user_id_v1';
const LANG_KEY = 'finsave_language_v1';
const DATA_PREFIX = 'finsave_data_v1_';

export const DEMO_USER_ID = 'demo_user_finsave';

export function getDemoUser(lang: LanguageCode = 'en'): UserProfile {
  return {
    id: DEMO_USER_ID,
    name: 'Arjun Reddy',
    email: 'demo@finsave.app',
    occupation: 'Delivery & Gig Partner',
    location: 'Hyderabad, Telangana',
    preferredLanguage: lang,
    isDemo: true,
    createdAt: new Date().toISOString(),
  };
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'te' || saved === 'hi') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

export function saveLanguage(lang: LanguageCode): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export function loadAccounts(): UserProfile[] {
  try {
    return safeParse<UserProfile[]>(localStorage.getItem(ACCOUNTS_KEY), []);
  } catch {
    return [];
  }
}

export function saveAccounts(accounts: UserProfile[]): void {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage errors
  }
}

export function loadSessionUser(): UserProfile | null {
  try {
    const userId = localStorage.getItem(SESSION_KEY);
    if (!userId) return null;
    if (userId === DEMO_USER_ID) {
      const demoOverrides = safeParse<UserProfile | null>(
        localStorage.getItem(`${DATA_PREFIX}demo_profile`),
        null
      );
      return demoOverrides ?? getDemoUser(loadLanguage());
    }
    const accounts = loadAccounts();
    return accounts.find((acc) => acc.id === userId) ?? null;
  } catch {
    return null;
  }
}

export function saveSessionUser(user: UserProfile | null): void {
  try {
    if (!user) {
      localStorage.removeItem(SESSION_KEY);
      return;
    }
    localStorage.setItem(SESSION_KEY, user.id);
    if (user.id === DEMO_USER_ID) {
      localStorage.setItem(`${DATA_PREFIX}demo_profile`, JSON.stringify(user));
    } else {
      const accounts = loadAccounts();
      const idx = accounts.findIndex((a) => a.id === user.id);
      if (idx >= 0) {
        accounts[idx] = user;
      } else {
        accounts.push(user);
      }
      saveAccounts(accounts);
    }
  } catch {
    // Ignore storage errors
  }
}

export function loadUserData(userId: string, isDemo: boolean): FinSaveData {
  try {
    const raw = localStorage.getItem(`${DATA_PREFIX}${userId}`);
    if (raw) {
      const parsed = safeParse<Partial<FinSaveData>>(raw, {});
      return {
        incomeEntries: Array.isArray(parsed.incomeEntries) ? parsed.incomeEntries : [],
        savingsRecords: Array.isArray(parsed.savingsRecords) ? parsed.savingsRecords : [],
        goals: Array.isArray(parsed.goals) && parsed.goals.length > 0 ? parsed.goals : createEmptyData().goals,
        contributions: Array.isArray(parsed.contributions) ? parsed.contributions : [],
        notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
        pendingSuggestion: parsed.pendingSuggestion ?? null,
      };
    }
  } catch {
    // Fallback below
  }
  const initial = isDemo ? createSeedDemoData() : createEmptyData();
  saveUserData(userId, initial);
  return initial;
}

export function saveUserData(userId: string, data: FinSaveData): void {
  try {
    localStorage.setItem(`${DATA_PREFIX}${userId}`, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
