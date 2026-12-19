import React, { useMemo, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getGoalDisplayName } from '../../data/translations';
import type { GoalIconKey, SavingsGoal } from '../../types/finsave';
import {
  formatDate,
  formatINR,
  formatPercent,
  getTodayISO,
  interpolateTemplate,
} from '../../utils/format';
import {
  Card,
  ConfirmDialog,
  EmptyState,
  GoalIcon,
  Modal,
} from '../ui/SharedUI';

const ICON_OPTIONS: GoalIconKey[] = [
  'shield',
  'graduation',
  'heart',
  'car',
  'target',
  'home',
  'briefcase',
  'sparkles',
];

export function GoalsView() {
  const {
    data,
    summary,
    t,
    language,
    addGoal,
    updateGoal,
    deleteGoal,
    addContribution,
    deleteContribution,
  } = useApp();

  // Create / Edit Goal modal state
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<SavingsGoal | null>(null);
  const [goalName, setGoalName] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalIcon, setGoalIcon] = useState<GoalIconKey>('target');
  const [goalDesc, setGoalDesc] = useState('');
  const [goalError, setGoalError] = useState<string | null>(null);

  // Add Contribution modal state
  const [contribGoal, setContribGoal] = useState<SavingsGoal | null>(null);
  const [contribAmount, setContribAmount] = useState('');
  const [contribNote, setContribNote] = useState('');
  const [contribDate, setContribDate] = useState(getTodayISO());
  const [contribError, setContribError] = useState<string | null>(null);

  // Delete confirmation state
  const [deleteGoalTarget, setDeleteGoalTarget] = useState<SavingsGoal | null>(null);

  const openCreateModal = () => {
    setEditingGoal(null);
    setGoalName('');
    setGoalTarget('');
    setGoalIcon('target');
    setGoalDesc('');
    setGoalError(null);
    setGoalModalOpen(true);
  };

  const openEditModal = (goal: SavingsGoal) => {
    setEditingGoal(goal);
    setGoalName(getGoalDisplayName(goal, t));
    setGoalTarget(String(goal.targetAmount));
    setGoalIcon(goal.icon);
    setGoalDesc(goal.description ?? '');
    setGoalError(null);
    setGoalModalOpen(true);
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    setGoalError(null);
    const trimmedName = goalName.trim();
    const numTarget = Number(goalTarget);

    if (!trimmedName) {
      setGoalError(t.goals_err_name);
      return;
    }
    if (!Number.isFinite(numTarget) || numTarget <= 0) {
      setGoalError(t.goals_err_target);
      return;
    }

    if (editingGoal) {
      updateGoal(editingGoal.id, {
        customName: trimmedName,
        targetAmount: numTarget,
        icon: goalIcon,
        description: goalDesc,
      });
    } else {
      addGoal({
        customName: trimmedName,
        targetAmount: numTarget,
        icon: goalIcon,
        description: goalDesc,
      });
    }
    setGoalModalOpen(false);
  };

  const openContribModal = (goal: SavingsGoal) => {
    setContribGoal(goal);
    setContribAmount(
      summary.unallocatedSavings > 0
        ? String(Math.min(500, summary.unallocatedSavings))
        : ''
    );
    setContribNote('');
    setContribDate(getTodayISO());
    setContribError(null);
  };

  const handleSaveContribution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contribGoal) return;
    setContribError(null);
    const num = Number(contribAmount);

    if (!Number.isFinite(num) || num <= 0) {
      setContribError(t.goals_err_contrib);
      return;
    }
    if (num > summary.unallocatedSavings) {
      setContribError(
        interpolateTemplate(t.goals_err_exceeds, {
          available: formatINR(summary.unallocatedSavings),
        })
      );
      return;
    }

    const ok = addContribution({
      goalId: contribGoal.id,
      amount: num,
      note: contribNote,
      date: contribDate,
    });

    if (ok) {
      setContribGoal(null);
    }
  };

  const sortedContributions = useMemo(() => {
    return [...data.contributions].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [data.contributions]);

  const goalLookup = useMemo(() => {
    const map = new Map<string, SavingsGoal>();
    for (const g of data.goals) map.set(g.id, g);
    return map;
  }, [data.goals]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#11221A] tracking-tight">
            {t.goals_title}
          </h1>
          <p className="mt-1 text-sm text-[#4C6156]">{t.goals_subtitle}</p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg transition-colors min-h-[44px] cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>{t.goals_create_btn}</span>
        </button>
      </div>

      {/* Balance Reconciliation Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <p className="text-xs font-medium text-[#4C6156]">{t.goals_summary_total}</p>
          <p className="mt-1.5 text-2xl font-semibold text-[#11221A] font-mono tabular-nums">
            {formatINR(summary.totalSavings)}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-medium text-[#4C6156]">{t.goals_summary_allocated}</p>
          <p className="mt-1.5 text-2xl font-semibold text-[#0E7A4B] font-mono tabular-nums">
            {formatINR(summary.allocatedToGoals)}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-medium text-[#4C6156]">{t.goals_summary_unallocated}</p>
          <p className="mt-1.5 text-2xl font-semibold text-[#11221A] font-mono tabular-nums">
            {formatINR(summary.unallocatedSavings)}
          </p>
        </Card>
      </div>

      {/* Goals Grid — Progress shown purely in numbers and percentages (NO progress bars) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {data.goals.map((goal) => {
          const saved = summary.goalSavedMap[goal.id] ?? 0;
          const pct = goal.targetAmount > 0 ? Math.min(999, (saved / goal.targetAmount) * 100) : 0;
          const remaining = Math.max(0, goal.targetAmount - saved);
          const isComplete = saved >= goal.targetAmount && goal.targetAmount > 0;
          const name = getGoalDisplayName(goal, t);

          return (
            <Card key={goal.id} className="flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-[#E8F5EE] text-[#0E7A4B] flex items-center justify-center shrink-0">
                      <GoalIcon icon={goal.icon} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-semibold text-[#11221A] truncate">
                        {name}
                      </h2>
                      {goal.description && (
                        <p className="text-xs text-[#6A7E73] truncate">{goal.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(goal)}
                      aria-label={`${t.btn_edit} ${name}`}
                      className="p-1.5 rounded-lg text-[#4C6156] hover:bg-[#EEF4F0] hover:text-[#11221A] transition-colors cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteGoalTarget(goal)}
                      aria-label={`${t.btn_delete} ${name}`}
                      className="p-1.5 rounded-lg text-[#4C6156] hover:bg-[#FEF2F2] hover:text-[#991B1B] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Numeric & Percentage Progress Readout (No progress bar) */}
                <div className="mt-5 pt-4 border-t border-[#E7EFEA] flex items-baseline justify-between gap-3">
                  <div>
                    <p className="text-3xl font-semibold text-[#0E7A4B] font-mono tabular-nums tracking-tight">
                      {formatPercent(pct)}
                    </p>
                    <p className="text-xs text-[#6A7E73] mt-0.5">
                      {isComplete
                        ? t.goals_complete_text
                        : interpolateTemplate(t.goals_reached_label, {
                            percent: formatPercent(pct),
                          })}
                    </p>
                  </div>
                  <div className="text-right tabular-nums">
                    <p className="text-sm font-mono font-semibold text-[#11221A]">
                      {formatINR(saved)}
                    </p>
                    <p className="text-xs text-[#6A7E73]">
                      {interpolateTemplate(t.goals_saved_of, {
                        saved: formatINR(saved),
                        target: formatINR(goal.targetAmount),
                      })}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs text-[#4C6156] tabular-nums">
                  {isComplete
                    ? t.goals_complete_text
                    : interpolateTemplate(t.goals_remaining, {
                        amount: formatINR(remaining),
                      })}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openContribModal(goal)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B5E3A] bg-[#E8F5EE] hover:bg-[#D5ECDF] rounded-lg transition-colors min-h-[44px] cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span>{t.goals_add_money_btn}</span>
              </button>
            </Card>
          );
        })}
      </div>

      {/* Contribution History */}
      <Card>
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E7EFEA]">
          <h2 className="text-lg font-semibold text-[#11221A]">{t.goals_history_title}</h2>
          <span className="text-xs text-[#6A7E73] tabular-nums">
            {sortedContributions.length}
          </span>
        </div>

        {sortedContributions.length === 0 ? (
          <div className="mt-4">
            <EmptyState
              title={t.goals_history_empty}
              description={t.goals_subtitle}
            />
          </div>
        ) : (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[480px]">
              <thead>
                <tr className="border-b border-[#DCE6DF] text-xs font-medium text-[#6A7E73]">
                  <th className="py-3 pr-3">{t.ana_col_week}</th>
                  <th className="py-3 pr-3">{t.goals_name_label}</th>
                  <th className="py-3 pr-3">{t.inc_notes}</th>
                  <th className="py-3 pr-3 text-right">{t.inc_col_amount}</th>
                  <th className="py-3 text-right">{t.inc_col_actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EFEA] text-sm">
                {sortedContributions.map((c) => {
                  const goal = goalLookup.get(c.goalId);
                  return (
                    <tr key={c.id} className="hover:bg-[#F6F9F7]">
                      <td className="py-3 pr-3 text-[#4C6156] whitespace-nowrap tabular-nums">
                        {formatDate(c.date, language)}
                      </td>
                      <td className="py-3 pr-3 font-medium text-[#11221A]">
                        {goal ? getGoalDisplayName(goal, t) : t.goal_personal}
                      </td>
                      <td className="py-3 pr-3 text-[#6A7E73]">
                        {c.note || '—'}
                      </td>
                      <td className="py-3 pr-3 text-right font-mono font-semibold tabular-nums text-[#0E7A4B] whitespace-nowrap">
                        +{formatINR(c.amount)}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => deleteContribution(c.id)}
                          aria-label={t.btn_delete}
                          className="p-1.5 rounded-lg text-[#4C6156] hover:bg-[#FEF2F2] hover:text-[#991B1B] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Create / Edit Goal Modal */}
      <Modal
        open={goalModalOpen}
        title={editingGoal ? t.goals_edit_title : t.goals_create_title}
        onClose={() => setGoalModalOpen(false)}
      >
        <form onSubmit={handleSaveGoal} className="space-y-4" noValidate>
          <div>
            <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="goal-name">
              {t.goals_name_label}
            </label>
            <input
              id="goal-name"
              type="text"
              value={goalName}
              onChange={(e) => setGoalName(e.target.value)}
              placeholder={t.goals_name_placeholder}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="goal-target">
              {t.goals_target_label}
            </label>
            <input
              id="goal-target"
              type="number"
              min={100}
              step={50}
              value={goalTarget}
              onChange={(e) => setGoalTarget(e.target.value)}
              placeholder="5000"
              className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
              required
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-[#11221A] mb-1.5">
              {t.goals_icon_label}
            </span>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {ICON_OPTIONS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setGoalIcon(key)}
                  className={`p-2.5 rounded-lg border flex items-center justify-center transition-colors cursor-pointer min-h-[42px] ${
                    goalIcon === key
                      ? 'bg-[#E8F5EE] border-[#0E7A4B] text-[#0E7A4B]'
                      : 'bg-white border-[#DCE6DF] text-[#4C6156] hover:bg-[#F6F9F7]'
                  }`}
                >
                  <GoalIcon icon={key} className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="goal-desc">
              {t.goals_desc_label}
            </label>
            <input
              id="goal-desc"
              type="text"
              value={goalDesc}
              onChange={(e) => setGoalDesc(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[44px]"
            />
          </div>

          {goalError && (
            <p className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5">
              {goalError}
            </p>
          )}

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setGoalModalOpen(false)}
              className="px-4 py-2.5 text-sm font-medium text-[#11221A] bg-[#EEF4F0] hover:bg-[#DCE6DF] rounded-lg min-h-[44px] cursor-pointer"
            >
              {t.btn_cancel}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg min-h-[44px] cursor-pointer"
            >
              {t.goals_save_btn}
            </button>
          </div>
        </form>
      </Modal>

      {/* Add Contribution Modal */}
      <Modal
        open={Boolean(contribGoal)}
        title={t.goals_contrib_title}
        onClose={() => setContribGoal(null)}
      >
        {contribGoal && (
          <form onSubmit={handleSaveContribution} className="space-y-4" noValidate>
            <p className="text-sm font-semibold text-[#11221A]">
              {getGoalDisplayName(contribGoal, t)}
            </p>
            <p className="text-xs text-[#0B5E3A] bg-[#E8F5EE] border border-[#CBE6D6] rounded-lg px-3.5 py-2.5 tabular-nums">
              {interpolateTemplate(t.goals_contrib_available, {
                amount: formatINR(summary.unallocatedSavings),
              })}
            </p>

            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="contrib-amt">
                {t.goals_contrib_amount}
              </label>
              <input
                id="contrib-amt"
                type="number"
                min={1}
                step={1}
                value={contribAmount}
                onChange={(e) => {
                  setContribAmount(e.target.value);
                  setContribError(null);
                }}
                placeholder="500"
                className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="contrib-date">
                {t.inc_week_date}
              </label>
              <input
                id="contrib-date"
                type="date"
                value={contribDate}
                onChange={(e) => setContribDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="contrib-note">
                {t.goals_contrib_note}
              </label>
              <input
                id="contrib-note"
                type="text"
                value={contribNote}
                onChange={(e) => setContribNote(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[44px]"
              />
            </div>

            {contribError && (
              <p className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5">
                {contribError}
              </p>
            )}

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setContribGoal(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#11221A] bg-[#EEF4F0] hover:bg-[#DCE6DF] rounded-lg min-h-[44px] cursor-pointer"
              >
                {t.btn_cancel}
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg min-h-[44px] cursor-pointer"
              >
                {t.goals_contrib_submit}
              </button>
            </div>
          </form>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteGoalTarget)}
        title={t.btn_delete}
        message={t.goals_delete_confirm}
        confirmLabel={t.btn_delete}
        cancelLabel={t.btn_cancel}
        destructive
        onCancel={() => setDeleteGoalTarget(null)}
        onConfirm={() => {
          if (deleteGoalTarget) deleteGoal(deleteGoalTarget.id);
          setDeleteGoalTarget(null);
        }}
      />
    </div>
  );
}
