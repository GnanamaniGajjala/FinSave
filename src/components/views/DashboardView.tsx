import React, { useMemo } from 'react';
import {
  ArrowRight,
  Bell,
  Plus,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { useSpeech } from '../../hooks/useSpeech';
import {
  formatDateTime,
  formatINR,
  formatShortWeek,
  interpolateTemplate,
} from '../../utils/format';
import { Card, EmptyState, SpeakButton } from '../ui/SharedUI';

export function DashboardView() {
  const { user, data, summary, t, language, setRoute, pushToast } = useApp();
  const { isSpeaking, speak, stopSpeaking, ttsSupported } = useSpeech(language);

  const chartData = useMemo(() => {
    const map = new Map<string, { weekDate: string; income: number; savings: number }>();

    for (const entry of data.incomeEntries) {
      const existing = map.get(entry.weekDate) ?? {
        weekDate: entry.weekDate,
        income: 0,
        savings: 0,
      };
      existing.income += entry.amount;
      map.set(entry.weekDate, existing);
    }

    for (const rec of data.savingsRecords) {
      const existing = map.get(rec.weekDate) ?? {
        weekDate: rec.weekDate,
        income: 0,
        savings: 0,
      };
      existing.savings += rec.savedAmount;
      map.set(rec.weekDate, existing);
    }

    return Array.from(map.values())
      .sort((a, b) => a.weekDate.localeCompare(b.weekDate))
      .map((item) => ({
        ...item,
        label: formatShortWeek(item.weekDate, language),
      }));
  }, [data.incomeEntries, data.savingsRecords, language]);

  const recentActivities = useMemo(() => {
    const items: {
      id: string;
      title: string;
      meta: string;
      amountText: string;
      isPositive: boolean;
      createdAt: string;
    }[] = [];

    for (const inc of data.incomeEntries) {
      items.push({
        id: inc.id,
        title: inc.source,
        meta: `${t.inc_col_amount} · ${formatShortWeek(inc.weekDate, language)}`,
        amountText: `+${formatINR(inc.amount)}`,
        isPositive: true,
        createdAt: inc.createdAt,
      });
    }

    for (const rec of data.savingsRecords) {
      const actionLabel =
        rec.action === 'accepted'
          ? t.eng_action_accepted
          : rec.action === 'modified'
          ? t.eng_action_modified
          : t.eng_action_skipped;
      items.push({
        id: rec.id,
        title: actionLabel,
        meta: `${t.nav_engine} · ${formatShortWeek(rec.weekDate, language)}`,
        amountText: rec.savedAmount > 0 ? formatINR(rec.savedAmount) : formatINR(0),
        isPositive: rec.savedAmount > 0,
        createdAt: rec.createdAt,
      });
    }

    return items
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 6);
  }, [data.incomeEntries, data.savingsRecords, language, t]);

  const recentNotifications = data.notifications.slice(0, 4);

  const summarySpeechText = [
    interpolateTemplate(t.dash_greeting, { name: user?.name ?? '' }),
    `${t.dash_total_income}: ${formatINR(summary.totalIncome)}.`,
    `${t.dash_total_savings}: ${formatINR(summary.totalSavings)}.`,
    `${t.dash_week_income}: ${formatINR(summary.latestWeekIncome)}.`,
    `${t.dash_week_savings}: ${formatINR(summary.latestWeekSavings)}.`,
    t.simulatedShort,
  ].join(' ');

  const handleSpeak = (text: string) => {
    if (!ttsSupported) {
      pushToast(t.voice_tts_unsupported, 'warning');
      return;
    }
    speak(text);
  };

  const hasData = data.incomeEntries.length > 0 || data.savingsRecords.length > 0;

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#11221A] tracking-tight">
            {interpolateTemplate(t.dash_greeting, { name: user?.name ?? '' })}
          </h1>
          <p className="mt-1 text-sm text-[#4C6156]">
            {t.dash_all_simulated} · {t.tagline}
          </p>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <SpeakButton
            text={summarySpeechText}
            isSpeaking={isSpeaking}
            onSpeak={handleSpeak}
            onStop={stopSpeaking}
            label={t.voice_read_aloud}
            stopLabel={t.voice_stop_reading}
          />
          <button
            type="button"
            onClick={() => setRoute('income')}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg transition-colors min-h-[40px] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>{t.dash_quick_checkin}</span>
          </button>
        </div>
      </div>

      {/* Pending Suggestion Action Banner */}
      {data.pendingSuggestion && (
        <div className="bg-[#E8F5EE] border border-[#B8DEC8] rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-[#0B4F32]">
              {t.dash_pending_title}
            </h2>
            <p className="text-sm text-[#234F39]">
              {interpolateTemplate(t.dash_pending_desc, {
                income: formatINR(data.pendingSuggestion.incomeAmount),
                source: data.pendingSuggestion.source,
                suggested: formatINR(data.pendingSuggestion.suggestedAmount),
              })}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRoute('engine')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg transition-colors min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap"
          >
            <span>{t.dash_review_suggestion}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 4 Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card>
          <p className="text-xs font-medium text-[#4C6156]">{t.dash_total_income}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#11221A] font-mono tabular-nums tracking-tight">
            {formatINR(summary.totalIncome)}
          </p>
          <p className="mt-2 text-xs text-[#6A7E73]">
            {data.incomeEntries.length} · {t.simulatedShort}
          </p>
        </Card>

        <Card>
          <p className="text-xs font-medium text-[#4C6156]">{t.dash_total_savings}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#0E7A4B] font-mono tabular-nums tracking-tight">
            {formatINR(summary.totalSavings)}
          </p>
          <p className="mt-2 text-xs text-[#6A7E73] tabular-nums">
            {t.dash_unallocated}: {formatINR(summary.unallocatedSavings)}
          </p>
        </Card>

        <Card>
          <p className="text-xs font-medium text-[#4C6156]">{t.dash_week_income}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#11221A] font-mono tabular-nums tracking-tight">
            {formatINR(summary.latestWeekIncome)}
          </p>
          <p className="mt-2 text-xs text-[#6A7E73]">{t.simulatedShort}</p>
        </Card>

        <Card>
          <p className="text-xs font-medium text-[#4C6156]">{t.dash_week_savings}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-semibold text-[#0E7A4B] font-mono tabular-nums tracking-tight">
            {formatINR(summary.latestWeekSavings)}
          </p>
          <p className="mt-2 text-xs text-[#6A7E73] tabular-nums">
            {t.dash_allocated_goals}: {formatINR(summary.allocatedToGoals)}
          </p>
        </Card>
      </div>

      {/* Charts or Empty State */}
      {!hasData ? (
        <Card>
          <EmptyState
            title={t.dash_empty_title}
            description={t.dash_empty_desc}
            actionLabel={t.dash_quick_checkin}
            onAction={() => setRoute('income')}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-base font-semibold text-[#11221A]">{t.dash_income_chart}</h2>
              <button
                type="button"
                onClick={() => setRoute('analytics')}
                className="text-xs font-medium text-[#0E7A4B] hover:underline cursor-pointer whitespace-nowrap"
              >
                {t.dash_view_all}
              </button>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7EFEA" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#4C6156', fontSize: 12 }}
                    axisLine={{ stroke: '#DCE6DF' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#4C6156', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `₹${v}`}
                  />
                  <Tooltip
                    formatter={(val) => [formatINR(Number(val ?? 0)), t.dash_income_chart]}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #DCE6DF',
                      borderRadius: '8px',
                      fontSize: '13px',
                    }}
                  />
                  <Bar dataKey="income" fill="#1D4E3B" radius={[6, 6, 0, 0]} maxBarSize={42} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-base font-semibold text-[#11221A]">{t.dash_savings_chart}</h2>
              <button
                type="button"
                onClick={() => setRoute('goals')}
                className="text-xs font-medium text-[#0E7A4B] hover:underline cursor-pointer whitespace-nowrap"
              >
                {t.nav_goals}
              </button>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="finsaveGreenFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0E7A4B" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#0E7A4B" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E7EFEA" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#4C6156', fontSize: 12 }}
                    axisLine={{ stroke: '#DCE6DF' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#4C6156', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `₹${v}`}
                  />
                  <Tooltip
                    formatter={(val) => [formatINR(Number(val ?? 0)), t.dash_savings_chart]}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #DCE6DF',
                      borderRadius: '8px',
                      fontSize: '13px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="savings"
                    stroke="#0E7A4B"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#finsaveGreenFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {/* Recent Activity & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-7">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E7EFEA]">
            <h2 className="text-base font-semibold text-[#11221A]">{t.dash_recent_activity}</h2>
            <button
              type="button"
              onClick={() => setRoute('analytics')}
              className="text-xs font-medium text-[#0E7A4B] hover:underline cursor-pointer whitespace-nowrap"
            >
              {t.dash_view_all}
            </button>
          </div>
          {recentActivities.length === 0 ? (
            <p className="py-8 text-sm text-[#6A7E73] text-center">{t.dash_no_activity}</p>
          ) : (
            <div className="divide-y divide-[#E7EFEA]">
              {recentActivities.map((item) => (
                <div
                  key={item.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#11221A] truncate">{item.title}</p>
                    <p className="text-xs text-[#6A7E73] mt-0.5">{item.meta}</p>
                  </div>
                  <span
                    className={`text-sm font-semibold font-mono tabular-nums shrink-0 ${
                      item.isPositive ? 'text-[#0E7A4B]' : 'text-[#6A7E73]'
                    }`}
                  >
                    {item.amountText}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="lg:col-span-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E7EFEA]">
            <h2 className="text-base font-semibold text-[#11221A] flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#0E7A4B]" />
              <span>{t.dash_recent_notifications}</span>
            </h2>
            <button
              type="button"
              onClick={() => setRoute('notifications')}
              className="text-xs font-medium text-[#0E7A4B] hover:underline cursor-pointer whitespace-nowrap"
            >
              {t.dash_view_all}
            </button>
          </div>
          {recentNotifications.length === 0 ? (
            <p className="py-8 text-sm text-[#6A7E73] text-center">{t.dash_no_notifications}</p>
          ) : (
            <div className="divide-y divide-[#E7EFEA]">
              {recentNotifications.map((n) => {
                const title = t[n.titleKey as keyof typeof t] ?? n.titleKey;
                const msgTemplate = t[n.messageKey as keyof typeof t] ?? n.messageKey;
                const msg = interpolateTemplate(msgTemplate, n.params);
                return (
                  <div key={n.id} className="py-3.5">
                    <p className={`text-sm ${n.read ? 'font-medium text-[#4C6156]' : 'font-semibold text-[#11221A]'}`}>
                      {title}
                    </p>
                    <p className="text-xs text-[#4C6156] mt-0.5 leading-relaxed">{msg}</p>
                    <p className="text-[11px] text-[#6A7E73] mt-1 tabular-nums">
                      {formatDateTime(n.createdAt, language)}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
