import React from 'react';
import {
  Briefcase,
  Car,
  GraduationCap,
  HeartPulse,
  Home,
  ShieldCheck,
  Sparkles,
  Square,
  Target,
  Volume2,
  X,
} from 'lucide-react';
import type { GoalIconKey, LanguageCode } from '../../types/finsave';
import { useApp } from '../../context/AppContext';

export function Card({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white border border-[#DCE6DF] rounded-xl p-5 md:p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function GoalIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: GoalIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'graduation':
      return <GraduationCap className={className} />;
    case 'heart':
      return <HeartPulse className={className} />;
    case 'car':
      return <Car className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    default:
      return <Target className={className} />;
  }
}

export function LanguageSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { language, setLanguage, t } = useApp();
  const options: { code: LanguageCode; label: string }[] = [
    { code: 'en', label: t.lang_en },
    { code: 'te', label: t.lang_te },
    { code: 'hi', label: t.lang_hi },
  ];

  return (
    <div
      role="group"
      aria-label={t.language_label}
      className="inline-flex items-center gap-0.5 p-1 bg-[#EEF4F0] rounded-lg border border-[#DCE6DF]"
    >
      {options.map((opt) => {
        const active = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLanguage(opt.code)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? 'bg-white text-[#0E7A4B] shadow-sm'
                : 'text-[#4C6156] hover:text-[#11221A]'
            } ${compact ? 'min-h-[34px]' : 'min-h-[38px]'}`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function SpeakButton({
  text,
  isSpeaking,
  onSpeak,
  onStop,
  label,
  stopLabel,
  className = '',
}: {
  text: string;
  isSpeaking: boolean;
  onSpeak: (text: string) => void;
  onStop: () => void;
  label: string;
  stopLabel: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => (isSpeaking ? onStop() : onSpeak(text))}
      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-[#DCE6DF] bg-white text-[#11221A] hover:bg-[#EEF4F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${className}`}
    >
      {isSpeaking ? (
        <>
          <Square className="w-3.5 h-3.5 text-[#0E7A4B] fill-[#0E7A4B]" />
          <span>{stopLabel}</span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 text-[#0E7A4B]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="py-10 px-6 text-center rounded-xl border border-dashed border-[#C7D7CD] bg-[#F6F9F7]">
      <h3 className="text-base font-semibold text-[#11221A]">{title}</h3>
      <p className="mt-1.5 text-sm text-[#4C6156] max-w-md mx-auto">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg transition-colors min-h-[44px] cursor-pointer whitespace-nowrap"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11221A]/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full max-w-lg bg-white border border-[#DCE6DF] rounded-xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E7EFEA]">
          <h2 className="text-lg font-semibold text-[#11221A]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-lg text-[#4C6156] hover:bg-[#EEF4F0] hover:text-[#11221A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  destructive = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <Modal open={open} title={title} onClose={onCancel}>
      <p className="text-sm text-[#4C6156] leading-relaxed">{message}</p>
      <div className="mt-6 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2.5 text-sm font-medium text-[#11221A] bg-[#EEF4F0] hover:bg-[#DCE6DF] rounded-lg transition-colors min-h-[44px] cursor-pointer whitespace-nowrap"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className={`px-4 py-2.5 text-sm font-semibold text-white rounded-lg transition-colors min-h-[44px] cursor-pointer whitespace-nowrap ${
            destructive
              ? 'bg-[#B91C1C] hover:bg-[#991B1B]'
              : 'bg-[#0E7A4B] hover:bg-[#0A633C]'
          }`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();
  if (toasts.length === 0) return null;
  return (
    <div
      className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)]"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start justify-between gap-3 px-4 py-3 rounded-xl border text-sm font-medium shadow-sm ${
            toast.type === 'error'
              ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
              : toast.type === 'warning'
              ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
              : toast.type === 'info'
              ? 'bg-white border-[#DCE6DF] text-[#11221A]'
              : 'bg-[#0E7A4B] border-[#0E7A4B] text-white'
          }`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss"
            className="opacity-75 hover:opacity-100 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
