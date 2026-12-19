import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useSpeech } from '../../hooks/useSpeech';
import { formatINR } from '../../utils/format';
import { calculateBaseSuggestion } from '../../utils/savingsEngine';
import { Card, SpeakButton } from '../ui/SharedUI';

export function LiteracyView() {
  const { t, language, pushToast } = useApp();
  const { isSpeaking, speak, stopSpeaking, ttsSupported } = useSpeech(language);

  const [activeTipId, setActiveTipId] = useState<string | null>(null);
  const [splitIncome, setSplitIncome] = useState('5000');

  const tips = useMemo(
    () => [
      {
        id: 'tip1',
        number: '01',
        title: t.lit_tip1_title,
        body: t.lit_tip1_body,
        action: t.lit_tip1_action,
      },
      {
        id: 'tip2',
        number: '02',
        title: t.lit_tip2_title,
        body: t.lit_tip2_body,
        action: t.lit_tip2_action,
      },
      {
        id: 'tip3',
        number: '03',
        title: t.lit_tip3_title,
        body: t.lit_tip3_body,
        action: t.lit_tip3_action,
      },
      {
        id: 'tip4',
        number: '04',
        title: t.lit_tip4_title,
        body: t.lit_tip4_body,
        action: t.lit_tip4_action,
      },
    ],
    [t]
  );

  const splitBreakdown = useMemo(() => {
    const val = Number(splitIncome);
    const safe = Number.isFinite(val) && val > 0 ? val : 0;
    const savings = calculateBaseSuggestion(safe);
    const essentials = Math.round(safe * 0.7);
    const buffer = Math.max(0, safe - essentials - savings);
    return { safe, essentials, buffer, savings };
  }, [splitIncome]);

  const handleReadTip = (id: string, text: string) => {
    if (!ttsSupported) {
      pushToast(t.voice_tts_unsupported, 'warning');
      return;
    }
    setActiveTipId(id);
    speak(text);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#11221A] tracking-tight">
          {t.lit_title}
        </h1>
        <p className="mt-1 text-sm text-[#4C6156]">{t.lit_subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {tips.map((tip) => {
          const isThisSpeaking = isSpeaking && activeTipId === tip.id;
          return (
            <Card key={tip.id} className="flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-mono font-medium text-[#0E7A4B]">
                    {tip.number}.
                  </p>
                  <SpeakButton
                    text={`${tip.title}. ${tip.body} ${tip.action}`}
                    isSpeaking={isThisSpeaking}
                    onSpeak={(txt) => handleReadTip(tip.id, txt)}
                    onStop={() => {
                      stopSpeaking();
                      setActiveTipId(null);
                    }}
                    label={t.lit_read_tip}
                    stopLabel={t.voice_stop_reading}
                  />
                </div>
                <h2 className="mt-2 text-lg font-semibold text-[#11221A] leading-snug">
                  {tip.title}
                </h2>
                <p className="mt-2 text-sm text-[#4C6156] leading-relaxed">{tip.body}</p>
              </div>
              <p className="pt-3 border-t border-[#E7EFEA] text-sm font-medium text-[#0B5E3A]">
                {tip.action}
              </p>
            </Card>
          );
        })}
      </div>

      {/* Interactive Weekly Split Estimator */}
      <Card>
        <div className="max-w-2xl">
          <h2 className="text-lg font-semibold text-[#11221A]">{t.lit_split_title}</h2>
          <p className="mt-1 text-sm text-[#4C6156]">{t.lit_split_desc}</p>
        </div>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-4">
            <label className="block text-sm font-medium text-[#11221A] mb-1.5" htmlFor="lit-income">
              {t.lit_split_income}
            </label>
            <input
              id="lit-income"
              type="number"
              min={0}
              step={100}
              value={splitIncome}
              onChange={(e) => setSplitIncome(e.target.value)}
              className="w-full px-4 py-3 text-base font-mono tabular-nums rounded-lg border border-[#C7D7CD] bg-white text-[#11221A] focus:border-[#0E7A4B] focus:outline-none min-h-[46px]"
            />
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-[#F6F9F7] border border-[#DCE6DF]">
              <p className="text-xs text-[#6A7E73]">{t.lit_split_essentials}</p>
              <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-[#11221A]">
                {formatINR(splitBreakdown.essentials)}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F6F9F7] border border-[#DCE6DF]">
              <p className="text-xs text-[#6A7E73]">{t.lit_split_buffer}</p>
              <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-[#11221A]">
                {formatINR(splitBreakdown.buffer)}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#E8F5EE] border border-[#CBE6D6]">
              <p className="text-xs text-[#0B5E3A]">{t.lit_split_savings}</p>
              <p className="mt-1 text-xl font-semibold font-mono tabular-nums text-[#0E7A4B]">
                {formatINR(splitBreakdown.savings)}
              </p>
            </div>
          </div>
        </div>
        <p className="mt-4 text-xs text-[#6A7E73]">{t.illustrativeNote}</p>
      </Card>
    </div>
  );
}
