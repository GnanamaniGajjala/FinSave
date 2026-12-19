import React from 'react';
import { CheckCheck, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDateTime, interpolateTemplate } from '../../utils/format';
import { Card, EmptyState } from '../ui/SharedUI';

export function NotificationsView() {
  const {
    data,
    t,
    language,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    clearAllNotifications,
  } = useApp();

  const unreadCount = data.notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#11221A] tracking-tight">
            {t.notif_title}
          </h1>
          <p className="mt-1 text-sm text-[#4C6156]">{t.notif_subtitle}</p>
        </div>

        {data.notifications.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#0B5E3A] bg-[#E8F5EE] hover:bg-[#D5ECDF] rounded-lg transition-colors min-h-[40px] cursor-pointer whitespace-nowrap"
              >
                <CheckCheck className="w-4 h-4" />
                <span>{t.notif_mark_all}</span>
              </button>
            )}
            <button
              type="button"
              onClick={clearAllNotifications}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#4C6156] bg-white hover:bg-[#EEF4F0] border border-[#DCE6DF] rounded-lg transition-colors min-h-[40px] cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t.notif_clear_all}</span>
            </button>
          </div>
        )}
      </div>

      <Card>
        {data.notifications.length === 0 ? (
          <EmptyState title={t.notif_empty} description={t.notif_subtitle} />
        ) : (
          <div className="divide-y divide-[#E7EFEA]">
            {data.notifications.map((n) => {
              const title = t[n.titleKey as keyof typeof t] ?? n.titleKey;
              const template = t[n.messageKey as keyof typeof t] ?? n.messageKey;
              const message = interpolateTemplate(template, n.params);
              const typeLabel =
                n.type === 'income'
                  ? t.nav_income
                  : n.type === 'suggestion'
                  ? t.nav_engine
                  : n.type === 'goal'
                  ? t.nav_goals
                  : t.eng_action_skipped;

              return (
                <div
                  key={n.id}
                  className={`py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
                    n.read ? 'opacity-80' : ''
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-[#6A7E73]">
                      <span>{typeLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatDateTime(n.createdAt, language)}</span>
                    </div>
                    <h2
                      className={`text-sm ${
                        n.read ? 'font-medium text-[#4C6156]' : 'font-semibold text-[#11221A]'
                      }`}
                    >
                      {title}
                    </h2>
                    <p className="text-sm text-[#4C6156] leading-relaxed">{message}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!n.read && (
                      <button
                        type="button"
                        onClick={() => markNotificationRead(n.id)}
                        className="px-3 py-1.5 text-xs font-medium text-[#0E7A4B] bg-[#E8F5EE] hover:bg-[#D5ECDF] rounded-md transition-colors min-h-[36px] cursor-pointer whitespace-nowrap"
                      >
                        {t.notif_mark_read}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteNotification(n.id)}
                      aria-label={t.btn_delete}
                      className="p-2 rounded-lg text-[#4C6156] hover:bg-[#FEF2F2] hover:text-[#991B1B] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
