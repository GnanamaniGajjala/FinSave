import React, { useState } from 'react';
import { ArrowRight, Lock, UserCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useSpeech } from '../../hooks/useSpeech';
import { LanguageSwitcher, SpeakButton } from '../ui/SharedUI';

const AUTH_PHOTO_URL = '/src/assets/images/finsave_auth_editorial_1797702633833.jpg';

export function AuthScreen() {
  const { t, language, login, signup, demoLogin, pushToast } = useApp();
  const { isSpeaking, speak, stopSpeaking, ttsSupported } = useSpeech(language);

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [occupation, setOccupation] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'login') {
      const res = login(email, password);
      if (!res.ok && res.errorKey) {
        setError(t[res.errorKey]);
      }
    } else {
      const res = signup({ name, email, password, occupation });
      if (!res.ok && res.errorKey) {
        setError(t[res.errorKey]);
      }
    }
  };

  const handleSpeak = (text: string) => {
    if (!ttsSupported) {
      pushToast(t.voice_tts_unsupported, 'warning');
      return;
    }
    speak(text);
  };

  return (
    <div className="min-h-screen bg-[#F6F9F7] flex flex-col lg:grid lg:grid-cols-12">
      {/* Left editorial visual column */}
      <div className="relative lg:col-span-5 xl:col-span-6 min-h-[240px] lg:min-h-screen overflow-hidden bg-[#0B4F32] flex flex-col justify-end">
        {!imageFailed ? (
          <img
            src={AUTH_PHOTO_URL}
            alt="Calm workspace with notebook, tea, and green eucalyptus leaves"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0E7A4B] via-[#0B5E3A] to-[#083B24]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#082417]/90 via-[#082417]/40 to-[#082417]/20"
        />

        <div className="relative z-10 p-6 sm:p-10 lg:p-12 text-white max-w-xl">
          <p className="text-sm font-medium text-[#D6F0E2] tracking-wide">
            {t.appName}
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-balance">
            {t.auth_photo_caption}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E5F2EB] leading-relaxed">
            {t.tagline}
          </p>
          <p className="mt-6 text-xs text-[#C7DFD2]">
            {t.auth_photo_sub}
          </p>
        </div>
      </div>

      {/* Right auth form column */}
      <div className="lg:col-span-7 xl:col-span-6 flex flex-col justify-between p-6 sm:p-10 lg:p-14 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-xl font-bold tracking-tight text-[#0E7A4B] whitespace-nowrap shrink-0">
            {t.appName}
          </span>
          <div className="flex items-center gap-2 flex-wrap">
            <SpeakButton
              text={`${t.appName}. ${t.tagline}. ${t.auth_welcome_sub}`}
              isSpeaking={isSpeaking}
              onSpeak={handleSpeak}
              onStop={stopSpeaking}
              label={t.voice_read_aloud}
              stopLabel={t.voice_stop_reading}
            />
            <LanguageSwitcher compact />
          </div>
        </div>

        <div className="w-full max-w-md mx-auto my-8 lg:my-10">
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#11221A] leading-tight text-balance">
            {t.auth_welcome_title}
          </h1>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#4C6156] leading-relaxed">
            {t.auth_welcome_sub}
          </p>

          {/* Instant Demo Access */}
          <div className="mt-6 p-4 rounded-xl bg-[#E8F5EE] border border-[#CBE6D6]">
            <button
              type="button"
              onClick={demoLogin}
              className="w-full flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-[#0E7A4B] hover:bg-[#0A633C] rounded-lg transition-colors min-h-[48px] cursor-pointer whitespace-nowrap"
            >
              <UserCheck className="w-4 h-4 shrink-0" />
              <span>{t.auth_demo_btn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
            <p className="mt-2.5 text-xs text-[#234F39] leading-relaxed">
              {t.auth_demo_note}
            </p>
          </div>

          <div className="my-6 flex items-center gap-3 text-xs text-[#6A7E73]">
            <div className="h-px flex-1 bg-[#DCE6DF]" />
            <span>{t.auth_login_tab} / {t.auth_signup_tab}</span>
            <div className="h-px flex-1 bg-[#DCE6DF]" />
          </div>

          {/* Segmented Tabs */}
          <div
            role="tablist"
            className="grid grid-cols-2 gap-1 p-1 bg-[#EEF4F0] rounded-lg border border-[#DCE6DF]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[42px] whitespace-nowrap ${
                mode === 'login'
                  ? 'bg-white text-[#11221A] shadow-sm'
                  : 'text-[#4C6156] hover:text-[#11221A]'
              }`}
            >
              {t.auth_login_tab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              onClick={() => {
                setMode('signup');
                setError(null);
              }}
              className={`py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer min-h-[42px] whitespace-nowrap ${
                mode === 'signup'
                  ? 'bg-white text-[#11221A] shadow-sm'
                  : 'text-[#4C6156] hover:text-[#11221A]'
              }`}
            >
              {t.auth_signup_tab}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="auth-name">
                  {t.auth_name}
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.auth_name_placeholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="auth-email">
                {t.auth_email}
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.auth_email_placeholder}
                autoComplete="email"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="auth-password">
                {t.auth_password}
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.auth_password_placeholder}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
                required
              />
            </div>

            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="auth-occupation">
                  {t.auth_occupation}
                </label>
                <input
                  id="auth-occupation"
                  type="text"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  placeholder={t.auth_occupation_placeholder}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
                />
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full px-5 py-3 text-sm font-semibold text-[#11221A] bg-[#EEF4F0] hover:bg-[#DCE6DF] border border-[#C7D7CD] rounded-lg transition-colors min-h-[46px] cursor-pointer whitespace-nowrap"
            >
              {mode === 'login' ? t.auth_login_btn : t.auth_signup_btn}
            </button>
          </form>
        </div>

        <div className="pt-4 border-t border-[#E7EFEA] flex items-center gap-2 text-xs text-[#6A7E73]">
          <Lock className="w-3.5 h-3.5 shrink-0" />
          <span>{t.auth_local_security}</span>
        </div>
      </div>
    </div>
  );
}
