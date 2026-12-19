import React, { useState } from 'react';
import { LogOut, RotateCcw, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useSpeech } from '../../hooks/useSpeech';
import { Card, ConfirmDialog, LanguageSwitcher, SpeakButton } from '../ui/SharedUI';

export function ProfileView() {
  const {
    user,
    t,
    language,
    updateProfile,
    resetDemoData,
    clearAllData,
    logout,
    pushToast,
  } = useApp();
  const { isSpeaking, speak, stopSpeaking, ttsSupported } = useSpeech(language);

  const [name, setName] = useState(user?.name ?? '');
  const [occupation, setOccupation] = useState(user?.occupation ?? '');
  const [location, setLocation] = useState(user?.location ?? '');

  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateProfile({
      name: name.trim(),
      occupation: occupation.trim(),
      location: location.trim(),
    });
  };

  const handleVoiceTest = () => {
    if (!ttsSupported) {
      pushToast(t.voice_tts_unsupported, 'warning');
      return;
    }
    speak(t.prof_voice_sample);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#11221A] tracking-tight">
          {t.prof_title}
        </h1>
        <p className="mt-1 text-sm text-[#4C6156]">{t.prof_subtitle}</p>
      </div>

      {/* Account Details */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E7EFEA]">
          <h2 className="text-lg font-semibold text-[#11221A]">{t.prof_details_heading}</h2>
          <span className="text-xs text-[#0B5E3A] font-medium">
            {user?.isDemo ? t.prof_demo_badge : t.simulatedShort}
          </span>
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="prof-name">
                {t.auth_name}
              </label>
              <input
                id="prof-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="prof-email">
                {t.auth_email}
              </label>
              <input
                id="prof-email"
                type="email"
                value={user?.email ?? ''}
                disabled
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#DCE6DF] bg-[#F6F9F7] text-[#6A7E73] min-h-[46px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="prof-occ">
                {t.auth_occupation}
              </label>
              <input
                id="prof-occ"
                type="text"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                placeholder={t.auth_occupation_placeholder}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="prof-loc">
                {t.prof_location}
              </label>
              <input
                id="prof-loc"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={t.prof_location_placeholder}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg transition-colors min-h-[44px] cursor-pointer"
            >
              {t.prof_save_btn}
            </button>
          </div>
        </form>
      </Card>

      {/* Language & Audio */}
      <Card className="space-y-4">
        <h2 className="text-lg font-semibold text-[#11221A]">{t.language_label}</h2>
        <div className="flex flex-wrap items-center gap-3">
          <LanguageSwitcher />
          <SpeakButton
            text={t.prof_voice_sample}
            isSpeaking={isSpeaking}
            onSpeak={handleVoiceTest}
            onStop={stopSpeaking}
            label={t.prof_voice_test}
            stopLabel={t.voice_stop_reading}
          />
        </div>
      </Card>

      {/* Demo Data Management */}
      <Card className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#11221A]">{t.prof_data_heading}</h2>
          <p className="mt-1 text-sm text-[#4C6156] leading-relaxed">{t.prof_data_desc}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0B5E3A] bg-[#E8F5EE] hover:bg-[#D5ECDF] rounded-lg transition-colors min-h-[44px] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.prof_reset_demo}</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#991B1B] bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] rounded-lg transition-colors min-h-[44px] cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>{t.prof_clear_all}</span>
          </button>
        </div>
      </Card>

      {/* Sign out */}
      <div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#11221A] bg-white hover:bg-[#EEF4F0] border border-[#DCE6DF] rounded-lg transition-colors min-h-[44px] cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>{t.prof_logout_btn}</span>
        </button>
      </div>

      <ConfirmDialog
        open={confirmReset}
        title={t.prof_reset_demo}
        message={t.prof_reset_confirm}
        confirmLabel={t.btn_confirm}
        cancelLabel={t.btn_cancel}
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetDemoData();
          setConfirmReset(false);
        }}
      />

      <ConfirmDialog
        open={confirmClear}
        title={t.prof_clear_all}
        message={t.prof_clear_confirm}
        confirmLabel={t.btn_delete}
        cancelLabel={t.btn_cancel}
        destructive
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          clearAllData();
          setConfirmClear(false);
        }}
      />
    </div>
  );
}
