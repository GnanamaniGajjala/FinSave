import type { FinSaveData, SavingsGoal } from '../types/finsave';

function daysAgoISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createDefaultGoals(): SavingsGoal[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'goal_emergency',
      nameKey: 'goal_emergency',
      targetAmount: 10000,
      icon: 'shield',
      isDefault: true,
      description: '',
      createdAt: now,
    },
    {
      id: 'goal_education',
      nameKey: 'goal_education',
      targetAmount: 6000,
      icon: 'graduation',
      isDefault: true,
      description: '',
      createdAt: now,
    },
    {
      id: 'goal_medical',
      nameKey: 'goal_medical',
      targetAmount: 5000,
      icon: 'heart',
      isDefault: true,
      description: '',
      createdAt: now,
    },
    {
      id: 'goal_vehicle',
      nameKey: 'goal_vehicle',
      targetAmount: 8000,
      icon: 'car',
      isDefault: true,
      description: '',
      createdAt: now,
    },
    {
      id: 'goal_personal',
      nameKey: 'goal_personal',
      targetAmount: 4000,
      icon: 'target',
      isDefault: true,
      description: '',
      createdAt: now,
    },
  ];
}

export function createEmptyData(): FinSaveData {
  return {
    incomeEntries: [],
    savingsRecords: [],
    goals: createDefaultGoals(),
    contributions: [],
    notifications: [],
    pendingSuggestion: null,
  };
}

export function createSeedDemoData(): FinSaveData {
  const w1 = daysAgoISO(35);
  const w2 = daysAgoISO(28);
  const w3 = daysAgoISO(21);
  const w4 = daysAgoISO(14);
  const w5 = daysAgoISO(7);
  const w6 = daysAgoISO(1);

  return {
    incomeEntries: [
      {
        id: 'inc_1',
        amount: 3200,
        source: 'Delivery & Ride-Share',
        weekDate: w1,
        category: 'medium',
        notes: 'Regular weekday deliveries',
        createdAt: `${w1}T18:00:00.000Z`,
        updatedAt: `${w1}T18:00:00.000Z`,
      },
      {
        id: 'inc_2',
        amount: 2000,
        source: 'Delivery & Ride-Share',
        weekDate: w2,
        category: 'low',
        notes: 'Heavy rain reduced orders',
        createdAt: `${w2}T18:00:00.000Z`,
        updatedAt: `${w2}T18:00:00.000Z`,
      },
      {
        id: 'inc_3',
        amount: 5000,
        source: 'Delivery & Ride-Share',
        weekDate: w3,
        category: 'medium',
        notes: 'Busy weekend incentives',
        createdAt: `${w3}T18:00:00.000Z`,
        updatedAt: `${w3}T18:00:00.000Z`,
      },
      {
        id: 'inc_4',
        amount: 1800,
        source: 'Local Repair Work',
        weekDate: w4,
        category: 'low',
        notes: 'Slow week, focused on essentials',
        createdAt: `${w4}T18:00:00.000Z`,
        updatedAt: `${w4}T18:00:00.000Z`,
      },
      {
        id: 'inc_5',
        amount: 7000,
        source: 'Delivery & Festival Bonus',
        weekDate: w5,
        category: 'high',
        notes: 'High festival season demand',
        createdAt: `${w5}T18:00:00.000Z`,
        updatedAt: `${w5}T18:00:00.000Z`,
      },
      {
        id: 'inc_6',
        amount: 5200,
        source: 'Delivery & Ride-Share',
        weekDate: w6,
        category: 'medium',
        notes: 'Steady week with evening trips',
        createdAt: `${w6}T18:00:00.000Z`,
        updatedAt: `${w6}T18:00:00.000Z`,
      },
    ],
    savingsRecords: [
      {
        id: 'sav_1',
        incomeEntryId: 'inc_1',
        weekDate: w1,
        incomeAmount: 3200,
        suggestedAmount: 260,
        savedAmount: 260,
        action: 'accepted',
        classification: 'steady',
        goalId: 'goal_emergency',
        note: 'Initial steady week save',
        createdAt: `${w1}T18:05:00.000Z`,
      },
      {
        id: 'sav_2',
        incomeEntryId: 'inc_2',
        weekDate: w2,
        incomeAmount: 2000,
        suggestedAmount: 100,
        savedAmount: 100,
        action: 'accepted',
        classification: 'lean',
        goalId: 'goal_emergency',
        note: 'Small flexible save during rain week',
        createdAt: `${w2}T18:05:00.000Z`,
      },
      {
        id: 'sav_3',
        incomeEntryId: 'inc_3',
        weekDate: w3,
        incomeAmount: 5000,
        suggestedAmount: 500,
        savedAmount: 500,
        action: 'accepted',
        classification: 'steady',
        goalId: 'goal_medical',
        note: 'Saved suggested 10%',
        createdAt: `${w3}T18:05:00.000Z`,
      },
      {
        id: 'sav_4',
        incomeEntryId: 'inc_4',
        weekDate: w4,
        incomeAmount: 1800,
        suggestedAmount: 60,
        savedAmount: 0,
        action: 'skipped',
        classification: 'lean',
        goalId: null,
        note: 'Skipped safely during lean week',
        createdAt: `${w4}T18:05:00.000Z`,
      },
      {
        id: 'sav_5',
        incomeEntryId: 'inc_5',
        weekDate: w5,
        incomeAmount: 7000,
        suggestedAmount: 1120,
        savedAmount: 1000,
        action: 'modified',
        classification: 'strong',
        goalId: 'goal_vehicle',
        note: 'Kept ₹1,000 for vehicle service',
        createdAt: `${w5}T18:05:00.000Z`,
      },
      {
        id: 'sav_6',
        incomeEntryId: 'inc_6',
        weekDate: w6,
        incomeAmount: 5200,
        suggestedAmount: 550,
        savedAmount: 550,
        action: 'accepted',
        classification: 'steady',
        goalId: 'goal_education',
        note: 'Accepted steady week nudge',
        createdAt: `${w6}T18:05:00.000Z`,
      },
    ],
    goals: createDefaultGoals(),
    contributions: [
      {
        id: 'con_1',
        goalId: 'goal_emergency',
        amount: 360,
        date: w2,
        note: 'Emergency cushion from weeks 1 & 2',
        savingsRecordId: 'sav_2',
        createdAt: `${w2}T18:10:00.000Z`,
      },
      {
        id: 'con_2',
        goalId: 'goal_medical',
        amount: 500,
        date: w3,
        note: 'Week 3 savings allocation',
        savingsRecordId: 'sav_3',
        createdAt: `${w3}T18:10:00.000Z`,
      },
      {
        id: 'con_3',
        goalId: 'goal_vehicle',
        amount: 1000,
        date: w5,
        note: 'Festival bonus week contribution',
        savingsRecordId: 'sav_5',
        createdAt: `${w5}T18:10:00.000Z`,
      },
      {
        id: 'con_4',
        goalId: 'goal_education',
        amount: 550,
        date: w6,
        note: 'Course & books savings',
        savingsRecordId: 'sav_6',
        createdAt: `${w6}T18:10:00.000Z`,
      },
    ],
    notifications: [
      {
        id: 'not_1',
        type: 'income',
        titleKey: 'notif_income_title',
        messageKey: 'notif_income_msg',
        params: { amount: '₹5,200', source: 'Delivery & Ride-Share' },
        read: false,
        createdAt: `${w6}T18:00:00.000Z`,
      },
      {
        id: 'not_2',
        type: 'goal',
        titleKey: 'notif_goal_title',
        messageKey: 'notif_goal_msg',
        params: { amount: '₹550', goal: 'Education' },
        read: false,
        createdAt: `${w6}T18:10:00.000Z`,
      },
      {
        id: 'not_3',
        type: 'skip',
        titleKey: 'notif_skip_title',
        messageKey: 'notif_skip_msg',
        params: { amount: '₹1,800' },
        read: true,
        createdAt: `${w4}T18:05:00.000Z`,
      },
    ],
    pendingSuggestion: null,
  };
}
