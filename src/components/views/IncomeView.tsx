import React, { useMemo, useState } from 'react';
import { Mic, MicOff, Pencil, Search, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useSpeech } from '../../hooks/useSpeech';
import type { IncomeCategory, IncomeEntry } from '../../types/finsave';
import {
  extractNumberFromSpeech,
  formatDate,
  formatINR,
  getTodayISO,
} from '../../utils/format';
import { suggestIncomeCategory } from '../../utils/savingsEngine';
import { Card, ConfirmDialog, EmptyState, SpeakButton } from '../ui/SharedUI';

export function IncomeView() {
  const { data, t, language, addIncome, updateIncome, deleteIncome, pushToast } = useApp();
  const {
    isSpeaking,
    speak,
    stopSpeaking,
    ttsSupported,
    isListening,
    startListening,
    stopListening,
    sttSupported,
  } = useSpeech(language);

  const sourcePresets = useMemo(
    () => [
      t.src_delivery,
      t.src_freelance,
      t.src_retail,
      t.src_repair,
      t.src_tutoring,
      t.src_agriculture,
      t.src_other,
    ],
    [t]
  );

  const [editingId, setEditingId] = useState<string | null>(null);
  const [amount, setAmount] = useState('');
  const [selectedSource, setSelectedSource] = useState<string>(t.src_delivery);
  const [customSource, setCustomSource] = useState('');
  const [weekDate, setWeekDate] = useState<string>(getTodayISO());
  const [category, setCategory] = useState<IncomeCategory>('medium');
  const [categoryTouched, setCategoryTouched] = useState(false);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);

  // Table filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | IncomeCategory>('all');
  const [deleteTarget, setDeleteTarget] = useState<IncomeEntry | null>(null);

  const handleAmountChange = (val: string) => {
    setAmount(val);
    setFormError(null);
    const num = Number(val);
    if (!categoryTouched && Number.isFinite(num) && num > 0) {
      setCategory(suggestIncomeCategory(num, data.incomeEntries));
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setAmount('');
    setSelectedSource(t.src_delivery);
    setCustomSource('');
    setWeekDate(getTodayISO());
    setCategory('medium');
    setCategoryTouched(false);
    setNotes('');
    setFormError(null);
    setVoiceFeedback(null);
  };

  const startEdit = (entry: IncomeEntry) => {
    setEditingId(entry.id);
    setAmount(String(entry.amount));
    if (sourcePresets.includes(entry.source)) {
      setSelectedSource(entry.source);
      setCustomSource('');
    } else {
      setSelectedSource(t.src_other);
      setCustomSource(entry.source);
    }
    setWeekDate(entry.weekDate);
    setCategory(entry.category);
    setCategoryTouched(true);
    setNotes(entry.notes);
    setFormError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVoiceAmount = () => {
    setVoiceFeedback(null);
    if (!sttSupported) {
      setVoiceFeedback(t.voice_unsupported);
      pushToast(t.voice_unsupported, 'warning');
      return;
    }
    if (isListening) {
      stopListening();
      return;
    }
    startListening(
      (spokenText) => {
        const parsed = extractNumberFromSpeech(spokenText);
        if (parsed && parsed > 0) {
          handleAmountChange(String(parsed));
          setVoiceFeedback(`${t.voice_heard}: "${spokenText}" → ${formatINR(parsed)}`);
        } else {
          setVoiceFeedback(`${t.voice_heard}: "${spokenText}". ${t.voice_no_number}`);
        }
      },
      () => {
        setVoiceFeedback(t.voice_no_number);
      }
    );
  };

  const handleSpeakInstructions = () => {
    if (!ttsSupported) {
      pushToast(t.voice_tts_unsupported, 'warning');
      return;
    }
    speak(t.inc_voice_instruction);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const numAmount = Number(amount);
    if (!Number.isFinite(numAmount) || numAmount <= 0) {
      setFormError(t.inc_err_amount);
      return;
    }
    const finalSource =
      selectedSource === t.src_other ? customSource.trim() : selectedSource.trim();
    if (!finalSource) {
      setFormError(t.inc_err_source);
      return;
    }
    if (!weekDate) {
      setFormError(t.inc_err_date);
      return;
    }

    if (editingId) {
      updateIncome(editingId, {
        amount: numAmount,
        source: finalSource,
        weekDate,
        category,
        notes,
      });
      resetForm();
    } else {
      addIncome({
        amount: numAmount,
        source: finalSource,
        weekDate,
        category,
        notes,
      });
      resetForm();
    }
  };

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...data.incomeEntries]
      .sort((a, b) => b.weekDate.localeCompare(a.weekDate))
      .filter((entry) => {
        if (categoryFilter !== 'all' && entry.category !== categoryFilter) return false;
        if (!q) return true;
        return (
          entry.source.toLowerCase().includes(q) ||
          entry.notes.toLowerCase().includes(q) ||
          entry.weekDate.includes(q)
        );
      });
  }, [data.incomeEntries, searchQuery, categoryFilter]);

  const categoryLabel = (cat: IncomeCategory) =>
    cat === 'low' ? t.inc_cat_low : cat === 'high' ? t.inc_cat_high : t.inc_cat_medium;

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#11221A] tracking-tight">
            {t.inc_title}
          </h1>
          <p className="mt-1 text-sm text-[#4C6156]">{t.inc_subtitle}</p>
        </div>
        <SpeakButton
          text={t.inc_voice_instruction}
          isSpeaking={isSpeaking}
          onSpeak={handleSpeakInstructions}
          onStop={stopSpeaking}
          label={t.voice_read_aloud}
          stopLabel={t.voice_stop_reading}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Income Entry Form */}
        <Card className="xl:col-span-5">
          <h2 className="text-lg font-semibold text-[#11221A]">
            {editingId ? t.inc_form_edit : t.inc_form_add}
          </h2>

          <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
            {/* Amount + Voice Input */}
            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="inc-amount">
                {t.inc_amount}
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  id="inc-amount"
                  type="number"
                  min={1}
                  step="1"
                  inputMode="numeric"
                  value={amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  placeholder={t.inc_amount_placeholder}
                  className="flex-1 px-4 py-3 text-base font-mono tabular-nums rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[48px]"
                  required
                />
                <button
                  type="button"
                  onClick={handleVoiceAmount}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border transition-colors min-h-[48px] cursor-pointer whitespace-nowrap shrink-0 ${
                    isListening
                      ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                      : 'bg-[#E8F5EE] border-[#CBE6D6] text-[#0B5E3A] hover:bg-[#D8EFE2]'
                  }`}
                >
                  {isListening ? (
                    <>
                      <MicOff className="w-4 h-4 shrink-0" />
                      <span>{t.voice_input_stop}</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4 shrink-0" />
                      <span>{t.voice_input_start}</span>
                    </>
                  )}
                </button>
              </div>
              {isListening && (
                <p className="mt-2 text-xs text-[#0E7A4B] font-medium">{t.voice_listening}</p>
              )}
              {voiceFeedback && !isListening && (
                <p className="mt-2 text-xs text-[#4C6156]">{voiceFeedback}</p>
              )}
              {/* Quick Amount Buttons for Accessibility */}
              <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                {[2000, 5000, 7000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleAmountChange(String(preset))}
                    className="px-3 py-1.5 text-xs font-mono tabular-nums font-medium rounded-md border border-[#DCE6DF] bg-[#F6F9F7] text-[#11221A] hover:bg-[#E8F5EE] hover:border-[#B8DEC8] transition-colors cursor-pointer"
                  >
                    {formatINR(preset)}
                  </button>
                ))}
              </div>
            </div>

            {/* Source */}
            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="inc-source">
                {t.inc_source}
              </label>
              <select
                id="inc-source"
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value)}
                className="w-full px-3.5 py-3 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[48px]"
              >
                {sourcePresets.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </select>
              {selectedSource === t.src_other && (
                <input
                  type="text"
                  value={customSource}
                  onChange={(e) => setCustomSource(e.target.value)}
                  placeholder={t.inc_source_custom}
                  className="mt-2.5 w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[44px]"
                  required
                />
              )}
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="inc-date">
                {t.inc_week_date}
              </label>
              <input
                id="inc-date"
                type="date"
                value={weekDate}
                onChange={(e) => setWeekDate(e.target.value)}
                className="w-full px-3.5 py-3 text-sm font-mono tabular-nums rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[48px]"
                required
              />
            </div>

            {/* Category */}
            <div>
              <span className="block text-sm font-medium text-[#11221A] mb-1.5">
                {t.inc_category}
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EEF4F0] rounded-lg border border-[#DCE6DF]">
                {(['low', 'medium', 'high'] as IncomeCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      setCategoryTouched(true);
                    }}
                    className={`py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[42px] whitespace-nowrap ${
                      category === cat
                        ? 'bg-white text-[#0E7A4B] shadow-sm'
                        : 'text-[#4C6156] hover:text-[#11221A]'
                    }`}
                  >
                    {categoryLabel(cat)}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-xs text-[#6A7E73]">{t.inc_cat_auto_hint}</p>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="inc-notes">
                {t.inc_notes}
              </label>
              <textarea
                id="inc-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.inc_notes_placeholder}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none resize-none"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5"
              >
                {formError}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="submit"
                className="flex-1 px-5 py-3 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg transition-colors min-h-[48px] cursor-pointer whitespace-nowrap"
              >
                {editingId ? t.inc_update_btn : t.inc_save_btn}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-3 text-sm font-medium text-[#11221A] bg-[#EEF4F0] hover:bg-[#DCE6DF] rounded-lg transition-colors min-h-[48px] cursor-pointer whitespace-nowrap"
                >
                  {t.inc_cancel_edit}
                </button>
              )}
            </div>
          </form>
        </Card>

        {/* Income Records History Table */}
        <Card className="xl:col-span-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E7EFEA]">
            <h2 className="text-lg font-semibold text-[#11221A]">{t.inc_history_title}</h2>
            <span className="text-xs text-[#6A7E73] tabular-nums">
              {filteredEntries.length} records
            </span>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#6A7E73] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.inc_search_placeholder}
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#DCE6DF] bg-[#F6F9F7] text-[#11221A] focus:bg-white focus:border-[#0E7A4B] focus:outline-none min-h-[42px]"
              />
            </div>
            <div className="flex items-center gap-1 p-1 bg-[#EEF4F0] rounded-lg border border-[#DCE6DF] overflow-x-auto">
              {(['all', 'low', 'medium', 'high'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[34px] ${
                    categoryFilter === cat
                      ? 'bg-white text-[#11221A] shadow-sm'
                      : 'text-[#4C6156] hover:text-[#11221A]'
                  }`}
                >
                  {cat === 'all' ? t.inc_filter_all : categoryLabel(cat)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            {filteredEntries.length === 0 ? (
              <EmptyState
                title={t.inc_empty}
                description={t.inc_subtitle}
              />
            ) : (
              <div className="overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="border-b border-[#DCE6DF] text-xs font-medium text-[#6A7E73]">
                      <th className="py-3 pr-3">{t.inc_col_date}</th>
                      <th className="py-3 pr-3">{t.inc_col_source}</th>
                      <th className="py-3 pr-3">{t.inc_col_category}</th>
                      <th className="py-3 pr-3 text-right">{t.inc_col_amount}</th>
                      <th className="py-3 text-right">{t.inc_col_actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7EFEA] text-sm">
                    {filteredEntries.map((entry) => (
                      <tr key={entry.id} className="hover:bg-[#F6F9F7] transition-colors">
                        <td className="py-3.5 pr-3 text-[#4C6156] whitespace-nowrap tabular-nums">
                          {formatDate(entry.weekDate, language)}
                        </td>
                        <td className="py-3.5 pr-3">
                          <p className="font-medium text-[#11221A]">{entry.source}</p>
                          {entry.notes && (
                            <p className="text-xs text-[#6A7E73] mt-0.5 line-clamp-1">
                              {entry.notes}
                            </p>
                          )}
                        </td>
                        <td className="py-3.5 pr-3 text-[#4C6156] whitespace-nowrap">
                          {categoryLabel(entry.category)}
                        </td>
                        <td className="py-3.5 pr-3 text-right font-mono font-semibold tabular-nums text-[#11221A] whitespace-nowrap">
                          {formatINR(entry.amount)}
                        </td>
                        <td className="py-3.5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => startEdit(entry)}
                              aria-label={`${t.btn_edit} ${entry.source}`}
                              title={t.btn_edit}
                              className="p-2 rounded-lg text-[#4C6156] hover:bg-[#E8F5EE] hover:text-[#0E7A4B] transition-colors cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(entry)}
                              aria-label={`${t.btn_delete} ${entry.source}`}
                              title={t.btn_delete}
                              className="p-2 rounded-lg text-[#4C6156] hover:bg-[#FEF2F2] hover:text-[#991B1B] transition-colors cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Card>
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={t.btn_delete}
        message={t.inc_delete_confirm}
        confirmLabel={t.btn_delete}
        cancelLabel={t.btn_cancel}
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteIncome(deleteTarget.id);
            if (editingId === deleteTarget.id) resetForm();
          }
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
