import { useCallback, useEffect, useRef, useState } from 'react';
import type { LanguageCode } from '../types/finsave';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstanceLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function langToBCP47(lang: LanguageCode): string {
  if (lang === 'te') return 'te-IN';
  if (lang === 'hi') return 'hi-IN';
  return 'en-IN';
}

export function useSpeech(language: LanguageCode) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);

  const ttsSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const sttSupported = getSpeechRecognitionCtor() !== null;

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!ttsSupported || !text.trim()) return false;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langToBCP47(language);
      utterance.rate = 0.95;

      // Pick matching voice if installed
      const voices = window.speechSynthesis.getVoices();
      const targetPrefix = langToBCP47(language).slice(0, 2);
      const exact = voices.find((v) =>
        v.lang.toLowerCase().startsWith(langToBCP47(language).toLowerCase())
      );
      const fallback = voices.find((v) =>
        v.lang.toLowerCase().startsWith(targetPrefix)
      );
      if (exact ?? fallback) {
        utterance.voice = exact ?? fallback ?? null;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
      return true;
    },
    [language, ttsSupported]
  );

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    setIsListening(false);
  }, []);

  const startListening = useCallback(
    (onResult: (text: string) => void, onError?: () => void) => {
      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        onError?.();
        return false;
      }

      stopListening();
      setTranscript('');
      const recognition = new Ctor();
      recognition.lang = langToBCP47(language);
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const lastIdx = event.results.length - 1;
        const text = event.results[lastIdx]?.[0]?.transcript ?? '';
        setTranscript(text);
        if (text) onResult(text);
      };

      recognition.onerror = () => {
        setIsListening(false);
        onError?.();
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      try {
        setIsListening(true);
        recognition.start();
        return true;
      } catch {
        setIsListening(false);
        onError?.();
        return false;
      }
    },
    [language, stopListening]
  );

  useEffect(() => {
    return () => {
      stopSpeaking();
      stopListening();
    };
  }, [stopSpeaking, stopListening]);

  return {
    ttsSupported,
    sttSupported,
    isSpeaking,
    isListening,
    transcript,
    speak,
    stopSpeaking,
    startListening,
    stopListening,
  };
}
