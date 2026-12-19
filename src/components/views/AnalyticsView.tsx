import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import type { SavingsAction } from '../../types/finsave';
import {
  formatDate,
  formatINR,
  formatPercent,
  formatShortWeek,
} from '../../utils/format';
import { Card, EmptyState } from '../ui/SharedUI';

export function AnalyticsView() {
  const { data, summary, t, language, setRoute } = useApp();
  const [actionFilter, setActionFilter] = useState<'all' | SavingsAction>('all');

  const weeklySeries = useMemo(() => {
    const map = new Map<
      string,
      { weekDate: string; income: number; suggested: number; savings: number }
    >();

    for (const e of data.incomeEntries) {
      const row = map.get(e.weekDate) ?? {
        weekDate: e.weekDate,
        income: 0,
        suggested: 0,
        savings: 0,
      };
      row.income += e.amount;
      map.set(e.weekDate, row);
    }

    for (const s of data.savingsRecords) {
      const row = map.get(s.weekDate) ?? {
        weekDate: s.weekDate,
        income: 0,
        suggested: 0,
        savings: 0,
      };
      row.suggested += s.suggestedAmount;
      row.savings += s.savedAmount;
      map.set(s.weekDate, row);
    }

    return Array.from(map.values())
      .sort((a, b) => a.weekDate.localeCompare(b.weekDate))
      .map((item) => ({
        ...item,
        label: formatShortWeek(item.weekDate, language),
      }));
  }, [data.incomeEntries, data.savingsRecords, language]);

  const metrics = useMemo(() => {
    const incomes = weeklySeries.map((w) => w.income).filter((n) => n > 0);
    const weekCount = weeklySeries.length;
    const avgIncome = weekCount > 0 ? summary.totalIncome / weekCount : 0;
    const avgSavings = weekCount > 0 ? summary.totalSavings / weekCount : 0;
    const highest = incomes.length > 0 ? Math.max(...incomes) : 0;
    const lowest = incomes.length > 0 ? Math.min(...incomes) : 0;
    const savingsRate =
      summary.totalIncome > 0 ? (summary.totalSavings / summary.totalIncome) * 100 : 0;

    let weekChangeText = '—';
    if (weeklySeries.length >= 2) {
      const last = weeklySeries[weeklySeries.length - 1].income;
      const prev = weeklySeries[weeklySeries.length - 2].income;
      if (prev > 0) {
        const diffPct = Math.round(((last - prev) / prev) * 100);
        weekChangeText = `${diffPct >= 0 ? '+' : ''}${diffPct}%`;
      }
    }

    return {
      avgIncome,
      avgSavings,
      highest,
      lowest,
      savingsRate,
      weekChangeText,
    };
  }, [weeklySeries, summary]);

  const filteredDecisions = useMemo(() => {
    return [...data.savingsRecords]
      .sort((a, b) => b.weekDate.localeCompare(a.weekDate))
      .filter((r) => actionFilter === 'all' || r.action === actionFilter);
  }, [data.savingsRecords, actionFilter]);

  const actionLabel = (a: SavingsAction) =>
    a === 'accepted'
      ? t.eng_action_accepted
      : a === 'modified'
      ? t.eng_action_modified
      : t.eng_action_skipped;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#11221A] tracking-tight">
          {t.ana_title}
        </h1>
        <p className="mt-1 text-sm text-[#4C6156]">{t.ana_subtitle}</p>
      </div>

      {weeklySeries.length === 0 ? (
        <Card>
          <EmptyState
            title={t.ana_empty}
            description={t.dash_empty_desc}
            actionLabel={t.dash_quick_checkin}
            onAction={() => setRoute('income')}
          />
        </Card>
      ) : (
        <>
          {/* Summary Comparison KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <Card className="p-4">
              <p className="text-xs text-[#6A7E73]">{t.ana_avg_income}</p>
              <p className="mt-1.5 text-xl font-semibold font-mono tabular-nums text-[#11221A]">
                {formatINR(metrics.avgIncome)}
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-[#6A7E73]">{t.ana_avg_savings}</p>
              <p className="mt-1.5 text-xl font-semibold font-mono tabular-nums text-[#0E7A4B]">
                {formatINR(metrics.avgSavings)}
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-[#6A7E73]">{t.ana_highest_week}</p>
              <p className="mt-1.5 text-xl font-semibold font-mono tabular-nums text-[#11221A]">
                {formatINR(metrics.highest)}
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-[#6A7E73]">{t.ana_lowest_week}</p>
              <p className="mt-1.5 text-xl font-semibold font-mono tabular-nums text-[#11221A]">
                {formatINR(metrics.lowest)}
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-[#6A7E73]">{t.ana_savings_rate}</p>
              <p className="mt-1.5 text-xl font-semibold font-mono tabular-nums text-[#0E7A4B]">
                {formatPercent(metrics.savingsRate)}
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-xs text-[#6A7E73]">{t.ana_week_change}</p>
              <p className="mt-1.5 text-xl font-semibold font-mono tabular-nums text-[#11221A]">
                {metrics.weekChangeText}
              </p>
            </Card>
          </div>

          {/* Income vs Savings Comparison Chart */}
          <Card>
            <h2 className="text-base font-semibold text-[#11221A] mb-4">
              {t.ana_comparison_chart}
            </h2>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklySeries} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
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
                    formatter={(val, name) => [
                      formatINR(Number(val ?? 0)),
                      name === 'income' ? t.ana_col_income : t.ana_col_saved,
                    ]}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #DCE6DF',
                      borderRadius: '8px',
                      fontSize: '13px',
                    }}
                  />
                  <Legend
                    formatter={(value: string) =>
                      value === 'income' ? t.ana_col_income : t.ana_col_saved
                    }
                  />
                  <Bar dataKey="income" fill="#1D4E3B" radius={[6, 6, 0, 0]} maxBarSize={36} />
                  <Bar dataKey="savings" fill="#16A34A" radius={[6, 6, 0, 0]} maxBarSize={36} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Weekly Summary Table */}
          <Card>
            <h2 className="text-base font-semibold text-[#11221A] pb-3 border-b border-[#E7EFEA]">
              {t.ana_weekly_table}
            </h2>
            <div className="overflow-x-auto mt-2">
              <table className="w-full text-left border-collapse min-w-[480px]">
                <thead>
                  <tr className="border-b border-[#DCE6DF] text-xs font-medium text-[#6A7E73]">
                    <th className="py-3 pr-3">{t.ana_col_week}</th>
                    <th className="py-3 pr-3 text-right">{t.ana_col_income}</th>
                    <th className="py-3 pr-3 text-right">{t.ana_col_suggested}</th>
                    <th className="py-3 text-right">{t.ana_col_saved}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7EFEA] text-sm">
                  {[...weeklySeries].reverse().map((row) => (
                    <tr key={row.weekDate} className="hover:bg-[#F6F9F7]">
                      <td className="py-3 pr-3 text-[#4C6156] tabular-nums whitespace-nowrap">
                        {formatDate(row.weekDate, language)}
                      </td>
                      <td className="py-3 pr-3 text-right font-mono font-medium tabular-nums text-[#11221A]">
                        {formatINR(row.income)}
                      </td>
                      <td className="py-3 pr-3 text-right font-mono tabular-nums text-[#4C6156]">
                        {formatINR(row.suggested)}
                      </td>
                      <td className="py-3 text-right font-mono font-semibold tabular-nums text-[#0E7A4B]">
                        {formatINR(row.savings)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Savings Activity History Ledger */}
          <Card>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E7EFEA]">
              <h2 className="text-base font-semibold text-[#11221A]">{t.ana_activity_ledger}</h2>
              <div className="flex items-center gap-1 p-1 bg-[#EEF4F0] rounded-lg border border-[#DCE6DF] overflow-x-auto">
                {(['all', 'accepted', 'modified', 'skipped'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setActionFilter(status)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[34px] ${
                      actionFilter === status
                        ? 'bg-white text-[#11221A] shadow-sm'
                        : 'text-[#4C6156] hover:text-[#11221A]'
                    }`}
                  >
                    {status === 'all' ? t.ana_filter_action_all : actionLabel(status)}
                  </button>
                ))}
              </div>
            </div>

            {filteredDecisions.length === 0 ? (
              <p className="py-8 text-sm text-[#6A7E73] text-center">{t.dash_no_activity}</p>
            ) : (
              <div className="overflow-x-auto mt-2">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="border-b border-[#DCE6DF] text-xs font-medium text-[#6A7E73]">
                      <th className="py-3 pr-3">{t.ana_col_week}</th>
                      <th className="py-3 pr-3">{t.ana_col_status}</th>
                      <th className="py-3 pr-3 text-right">{t.ana_col_income}</th>
                      <th className="py-3 pr-3 text-right">{t.ana_col_suggested}</th>
                      <th className="py-3 text-right">{t.ana_col_saved}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7EFEA] text-sm">
                    {filteredDecisions.map((rec) => (
                      <tr key={rec.id} className="hover:bg-[#F6F9F7]">
                        <td className="py-3 pr-3 text-[#4C6156] tabular-nums whitespace-nowrap">
                          {formatDate(rec.weekDate, language)}
                        </td>
                        <td className="py-3 pr-3">
                          <span className="font-medium text-[#11221A]">
                            {actionLabel(rec.action)}
                          </span>
                          {rec.note && (
                            <p className="text-xs text-[#6A7E73] mt-0.5 line-clamp-1">
                              {rec.note}
                            </p>
                          )}
                        </td>
                        <td className="py-3 pr-3 text-right font-mono tabular-nums text-[#4C6156]">
                          {formatINR(rec.incomeAmount)}
                        </td>
                        <td className="py-3 pr-3 text-right font-mono tabular-nums text-[#4C6156]">
                          {formatINR(rec.suggestedAmount)}
                        </td>
                        <td
                          className={`py-3 text-right font-mono font-semibold tabular-nums ${
                            rec.savedAmount > 0 ? 'text-[#0E7A4B]' : 'text-[#6A7E73]'
                          }`}
                        >
                          {formatINR(rec.savedAmount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
