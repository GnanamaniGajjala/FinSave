import React, { useMemo, useState } from 'react';
import { Check, SlidersHorizontal, SkipForward } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getGoalDisplayName } from '../../data/translations';
import { useSpeech } from '../../hooks/useSpeech';
import type { SavingsSuggestion } from '../../types/finsave';
import { formatDate, formatINR, interpolateTemplate } from '../../utils/format';
import { generateAdaptiveSuggestion, ILLUSTRATIVE_EXAMPLES } from '../../utils/savingsEngine';
import { Card, EmptyState, SpeakButton } from '../ui/SharedUI';

export function SavingsEngineView() {
  const { data, t, language, resolveSuggestion, setRoute, pushToast } = useApp();
  const { isSpeaking, speak, stopSpeaking, ttsSupported } = useSpeech(language);

  const pending = data.pendingSuggestion;

  const [modifying, setModifying] = useState(false);
  const [customAmount, setCustomAmount] = useState<string>(
    pending ? String(pending.suggestedAmount) : ''
  );
  const [selectedGoalId, setSelectedGoalId] = useState<string>('');
  const [decisionNote, setDecisionNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Interactive simulator state
  const [simIncome, setSimIncome] = useState('5000');

  // Keep customAmount synced when a new pending suggestion arrives
  React.useEffect(() => {
    if (pending) {
      setCustomAmount(String(pending.suggestedAmount));
      setModifying(false);
      setError(null);
    }
  }, [pending?.incomeEntryId, pending?.suggestedAmount]);

  const simulatedResult = useMemo<SavingsSuggestion>(() => {
    const val = Number(simIncome);
    const safeIncome = Number.isFinite(val) && val > 0 ? val : 0;
    return generateAdaptiveSuggestion({
      incomeEntryId: 'sim',
      weekDate: '',
      incomeAmount: safeIncome,
      source: '',
      history: data.incomeEntries,
    });
  }, [simIncome, data.incomeEntries]);

  const classLabel = (cls: SavingsSuggestion['classification']) => {
    if (cls === 'lean') return t.eng_class_lean;
    if (cls === 'strong') return t.eng_class_strong;
    return t.eng_class_steady;
  };

  const buildExplanation = (s: SavingsSuggestion): string => {
    const basePart = interpolateTemplate(t.eng_reason_base, {
      income: formatINR(s.incomeAmount),
      base: formatINR(s.baseAmount),
    });

    if (s.priorWeeksCount >= 2 && s.historicalAverage) {
      const params = {
        count: s.priorWeeksCount,
        avg: formatINR(s.historicalAverage),
      };
      if (s.classification === 'lean') {
        return `${basePart} ${interpolateTemplate(t.eng_reason_lean_hist, params)}`;
      }
      if (s.classification === 'strong') {
        return `${basePart} ${interpolateTemplate(t.eng_reason_strong_hist, params)}`;
      }
      return `${basePart} ${interpolateTemplate(t.eng_reason_steady_hist, params)}`;
    }

    if (s.classification === 'lean') return `${basePart} ${t.eng_reason_no_hist_lean}`;
    if (s.classification === 'strong') return `${basePart} ${t.eng_reason_no_hist_strong}`;
    return `${basePart} ${t.eng_reason_no_hist_steady}`;
  };

  const handleAccept = () => {
    if (!pending) return;
    resolveSuggestion({
      action: 'accepted',
      amount: pending.suggestedAmount,
      goalId: selectedGoalId || null,
      note: decisionNote,
    });
  };

  const handleConfirmModified = () => {
    if (!pending) return;
    const val = Number(customAmount);
    if (!Number.isFinite(val) || val < 0 || val > pending.incomeAmount) {
      setError(t.eng_err_custom_amt);
      return;
    }
    resolveSuggestion({
      action: val === 0 ? 'skipped' : 'modified',
      amount: Math.round(val),
      goalId: val > 0 ? selectedGoalId || null : null,
      note: decisionNote,
    });
  };

  const handleSkip = () => {
    if (!pending) return;
    resolveSuggestion({
      action: 'skipped',
      amount: 0,
      goalId: null,
      note: decisionNote || t.eng_skip_note,
    });
  };

  const handleSpeak = (text: string) => {
    if (!ttsSupported) {
      pushToast(t.voice_tts_unsupported, 'warning');
      return;
    }
    speak(text);
  };

  const recentDecisions = [...data.savingsRecords]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 6);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#11221A] tracking-tight">
            {t.eng_title}
          </h1>
          <p className="mt-1 text-sm text-[#4C6156]">{t.eng_subtitle}</p>
        </div>
        {pending && (
          <SpeakButton
            text={`${t.eng_suggested_label}: ${formatINR(pending.suggestedAmount)}. ${buildExplanation(pending)} ${t.eng_never_forced}`}
            isSpeaking={isSpeaking}
            onSpeak={handleSpeak}
            onStop={stopSpeaking}
            label={t.voice_read_aloud}
            stopLabel={t.voice_stop_reading}
          />
        )}
      </div>

      {/* Active Suggestion Review */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E7EFEA]">
          <h2 className="text-lg font-semibold text-[#11221A]">{t.eng_active_heading}</h2>
          {pending && (
            <span className="text-xs font-medium text-[#4C6156] tabular-nums">
              {classLabel(pending.classification)} · {formatDate(pending.weekDate, language)}
            </span>
          )}
        </div>

        {!pending ? (
          <div className="mt-5">
            <EmptyState
              title={t.eng_no_pending_title}
              description={t.eng_no_pending_desc}
              actionLabel={t.eng_log_income_cta}
              onAction={() => setRoute('income')}
            />
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Suggestion figure & explanation */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <p className="text-sm text-[#4C6156]">{t.eng_suggested_label}</p>
                <p className="mt-1 text-4xl sm:text-5xl font-semibold text-[#0E7A4B] font-mono tabular-nums tracking-tight">
                  {formatINR(pending.suggestedAmount)}
                </p>
                <p className="mt-2 text-sm text-[#4C6156] tabular-nums">
                  {interpolateTemplate(t.eng_of_income, {
                    rate: pending.suggestedRatePercent,
                    income: formatINR(pending.incomeAmount),
                  })}{' '}
                  · {pending.source}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F6F9F7] border border-[#DCE6DF]">
                <h3 className="text-sm font-semibold text-[#11221A]">{t.eng_why_heading}</h3>
                <p className="mt-1.5 text-sm text-[#4C6156] leading-relaxed">
                  {buildExplanation(pending)}
                </p>
                <p className="mt-2.5 text-xs font-medium text-[#0B5E3A]">
                  {t.eng_never_forced}
                </p>
              </div>
            </div>

            {/* Action controls */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="eng-goal">
                  {t.eng_assign_goal}
                </label>
                <select
                  id="eng-goal"
                  value={selectedGoalId}
                  onChange={(e) => setSelectedGoalId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
                >
                  <option value="">{t.eng_assign_none}</option>
                  {data.goals.map((g) => (
                    <option key={g.id} value={g.id}>
                      {getGoalDisplayName(g, t)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="eng-note">
                  {t.inc_notes}
                </label>
                <input
                  id="eng-note"
                  type="text"
                  value={decisionNote}
                  onChange={(e) => setDecisionNote(e.target.value)}
                  placeholder={t.inc_notes_placeholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
                />
              </div>

              {modifying && (
                <div className="p-4 rounded-xl bg-[#F6F9F7] border border-[#DCE6DF] space-y-3">
                  <label className="block text-sm font-medium text-[#11221A]" htmlFor="eng-custom-amt">
                    {t.eng_modify_label}
                  </label>
                  <input
                    id="eng-custom-amt"
                    type="number"
                    min={0}
                    max={pending.incomeAmount}
                    step={10}
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setError(null);
                    }}
                    className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
                  />
                  <input
                    type="range"
                    min={0}
                    max={Math.max(100, Math.round(pending.incomeAmount * 0.35))}
                    step={10}
                    value={Math.min(
                      Number(customAmount) || 0,
                      Math.max(100, Math.round(pending.incomeAmount * 0.35))
                    )}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full accent-[#0E7A4B]"
                    aria-label={t.eng_modify_label}
                  />
                  {error && <p className="text-xs text-[#991B1B]">{error}</p>}
                  <button
                    type="button"
                    onClick={handleConfirmModified}
                    className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg transition-colors min-h-[46px] cursor-pointer"
                  >
                    {t.eng_confirm_modified_btn}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleAccept}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg transition-colors min-h-[48px] cursor-pointer whitespace-nowrap"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{t.eng_accept_btn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModifying((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#11221A] bg-[#EEF4F0] hover:bg-[#DCE6DF] border border-[#C7D7CD] rounded-lg transition-colors min-h-[48px] cursor-pointer whitespace-nowrap"
                >
                  <SlidersHorizontal className="w-4 h-4 shrink-0" />
                  <span>{t.eng_modify_btn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSkip}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#4C6156] bg-white hover:bg-[#F6F9F7] border border-[#DCE6DF] rounded-lg transition-colors min-h-[48px] cursor-pointer whitespace-nowrap"
                >
                  <SkipForward className="w-4 h-4 shrink-0" />
                  <span>{t.eng_skip_btn}</span>
                </button>
              </div>
              <p className="text-xs text-[#6A7E73]">{t.eng_skip_note}</p>
            </div>
          </div>
        )}
      </Card>

      {/* Interactive Simulator & Illustrative Reference Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <h2 className="text-base font-semibold text-[#11221A]">{t.eng_sim_heading}</h2>
          <p className="mt-1 text-sm text-[#4C6156]">{t.eng_sim_desc}</p>

          <div className="mt-4">
            <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="eng-sim-input">
              {t.eng_sim_input_label}
            </label>
            <input
              id="eng-sim-input"
              type="number"
              min={0}
              step={100}
              value={simIncome}
              onChange={(e) => setSimIncome(e.target.value)}
              className="w-full px-4 py-3 text-base font-mono tabular-nums rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
            />
            <div className="mt-2.5 flex items-center gap-2 flex-wrap">
              <span className="text-xs text-[#6A7E73]">{t.eng_sim_try_preset}:</span>
              {[2000, 5000, 7000, 10000].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setSimIncome(String(val))}
                  className={`px-3 py-1.5 text-xs font-mono tabular-nums font-medium rounded-md border transition-colors cursor-pointer ${
                    Number(simIncome) === val
                      ? 'bg-[#E8F5EE] border-[#0E7A4B] text-[#0B5E3A]'
                      : 'bg-[#F6F9F7] border-[#DCE6DF] text-[#11221A] hover:bg-[#EEF4F0]'
                  }`}
                >
                  {formatINR(val)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 p-4 rounded-xl bg-[#F6F9F7] border border-[#DCE6DF]">
            <div className="flex items-baseline justify-between gap-4 flex-wrap">
              <div>
                <p className="text-xs text-[#6A7E73]">{t.eng_suggested_label}</p>
                <p className="text-3xl font-semibold text-[#0E7A4B] font-mono tabular-nums mt-0.5">
                  {formatINR(simulatedResult.suggestedAmount)}
                </p>
              </div>
              <div className="text-right text-xs text-[#4C6156] tabular-nums">
                <p className="font-semibold text-[#11221A]">
                  {classLabel(simulatedResult.classification)}
                </p>
                <p className="mt-0.5">{simulatedResult.suggestedRatePercent}%</p>
              </div>
            </div>
            {simulatedResult.incomeAmount > 0 && (
              <p className="mt-3 text-xs text-[#4C6156] leading-relaxed">
                {buildExplanation(simulatedResult)}
              </p>
            )}
          </div>
          <p className="mt-3 text-xs text-[#6A7E73]">{t.illustrativeNote}</p>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-[#11221A]">{t.eng_table_heading}</h2>
          <p className="mt-1 text-xs text-[#6A7E73]">{t.illustrativeNote}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DCE6DF] text-xs font-medium text-[#6A7E73]">
                  <th className="py-2.5 pr-3">{t.eng_table_income}</th>
                  <th className="py-2.5 pr-3">{t.eng_table_suggested}</th>
                  <th className="py-2.5 pr-3">{t.eng_table_share}</th>
                  <th className="py-2.5">{t.eng_table_week_type}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7EFEA] text-sm">
                {ILLUSTRATIVE_EXAMPLES.map((row) => (
                  <tr key={row.income}>
                    <td className="py-3 pr-3 font-mono font-medium tabular-nums text-[#11221A]">
                      {formatINR(row.income)}
                    </td>
                    <td className="py-3 pr-3 font-mono font-semibold tabular-nums text-[#0E7A4B]">
                      {formatINR(row.suggested)}
                    </td>
                    <td className="py-3 pr-3 font-mono tabular-nums text-[#4C6156]">
                      {row.rate}
                    </td>
                    <td className="py-3 text-[#4C6156]">
                      {row.labelKey === 'tier_lean'
                        ? t.eng_tier_lean
                        : row.labelKey === 'tier_strong'
                        ? t.eng_tier_strong
                        : t.eng_tier_steady}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E7EFEA]">
            <h3 className="text-sm font-semibold text-[#11221A] mb-3">
              {t.eng_decisions_heading}
            </h3>
            {recentDecisions.length === 0 ? (
              <p className="text-xs text-[#6A7E73]">{t.dash_no_activity}</p>
            ) : (
              <div className="divide-y divide-[#E7EFEA]">
                {recentDecisions.map((rec) => (
                  <div
                    key={rec.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <span className="font-medium text-[#11221A]">
                        {rec.action === 'accepted'
                          ? t.eng_action_accepted
                          : rec.action === 'modified'
                          ? t.eng_action_modified
                          : t.eng_action_skipped}
                      </span>
                      <span className="text-xs text-[#6A7E73] ml-2 tabular-nums">
                        · {formatDate(rec.weekDate, language)}
                      </span>
                    </div>
                    <span
                      className={`font-mono font-semibold tabular-nums shrink-0 ${
                        rec.savedAmount > 0 ? 'text-[#0E7A4B]' : 'text-[#6A7E73]'
                      }`}
                    >
                      {formatINR(rec.savedAmount)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
