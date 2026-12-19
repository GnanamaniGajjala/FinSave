export type LanguageCode = 'en' | 'te' | 'hi';

export type NavRoute =
  | 'dashboard'
  | 'income'
  | 'engine'
  | 'goals'
  | 'analytics'
  | 'notifications'
  | 'literacy'
  | 'profile';

export type IncomeCategory = 'low' | 'medium' | 'high';

export type WeekClassification = 'lean' | 'steady' | 'strong';

export type SavingsAction = 'accepted' | 'modified' | 'skipped';

export type GoalIconKey =
  | 'shield'
  | 'graduation'
  | 'heart'
  | 'car'
  | 'target'
  | 'home'
  | 'briefcase'
  | 'sparkles';

export type NotificationType = 'income' | 'suggestion' | 'goal' | 'skip';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  password?: string; // Local demo auth only
  occupation: string;
  location: string;
  preferredLanguage: LanguageCode;
  isDemo: boolean;
  createdAt: string;
}

export interface IncomeEntry {
  id: string;
  amount: number;
  source: string;
  weekDate: string; // YYYY-MM-DD (week start or entry date)
  category: IncomeCategory;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface SavingsSuggestion {
  incomeEntryId: string;
  weekDate: string;
  incomeAmount: number;
  source: string;
  suggestedAmount: number;
  baseAmount: number;
  suggestedRatePercent: number;
  classification: WeekClassification;
  historicalAverage: number | null;
  priorWeeksCount: number;
  adjustmentPercent: number;
  minFlexible: number;
  maxFlexible: number;
  isVeryLean: boolean;
}

export interface SavingsRecord {
  id: string;
  incomeEntryId: string | null;
  weekDate: string;
  incomeAmount: number;
  suggestedAmount: number;
  savedAmount: number;
  action: SavingsAction;
  classification: WeekClassification;
  goalId?: string | null;
  note?: string;
  createdAt: string;
}

export interface SavingsGoal {
  id: string;
  nameKey?: string; // Used for default translatable names
  customName?: string;
  targetAmount: number;
  icon: GoalIconKey;
  isDefault: boolean;
  description?: string;
  createdAt: string;
}

export interface GoalContribution {
  id: string;
  goalId: string;
  amount: number;
  date: string;
  note: string;
  savingsRecordId?: string | null;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  type: NotificationType;
  titleKey: string;
  messageKey: string;
  params: Record<string, string | number>;
  read: boolean;
  createdAt: string;
}

export interface FinSaveData {
  incomeEntries: IncomeEntry[];
  savingsRecords: SavingsRecord[];
  goals: SavingsGoal[];
  contributions: GoalContribution[];
  notifications: AppNotification[];
  pendingSuggestion: SavingsSuggestion | null;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}
