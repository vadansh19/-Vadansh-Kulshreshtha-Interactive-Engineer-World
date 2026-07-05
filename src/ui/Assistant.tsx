import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { audio } from '@/audio/AudioManager';
import { queryAssistant, getSuggestions } from '@/utils/assistant';
import { getZone } from '@/config/world';
import { Icon } from './Icon';

/**
 * The AI navigator. A fully client-side command bar: ask a question and it
 * walks the player to the most relevant zone. No API key / network required.
 */
export function Assistant() {
  const open = useGameStore((s) => s.assistantOpen);
  const setOpen = useGameStore((s) => s.setAssistantOpen);
  const navigateTo = useGameStore((s) => s.navigateTo);

  const [query, setQuery] = useState('');
  const [reply, setReply] = useState<string | null>(null);
  const [chips, setChips] = useState<string[]>(getSuggestions());
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number>();

  useEffect(() => {
    if (open) {
      setReply(null);
      setQuery('');
      setChips(getSuggestions());
      // Focus after the enter animation.
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
    return () => window.clearTimeout(timer.current);
  }, [open]);

  const run = (raw: string) => {
    const result = queryAssistant(raw);
    setReply(result.reply);
    if (result.suggestions) setChips(result.suggestions);
    const zone = getZone(result.zoneId);
    audio.play('nav');
    // Give the user a beat to read the reply, then travel.
    timer.current = window.setTimeout(() => {
      navigateTo(result.zoneId);
      setOpen(false);
    }, zone ? 850 : 0);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-24 sm:pt-32">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            className="glass-strong relative w-full max-w-lg rounded-2xl p-4"
          >
            <div className="mb-3 flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-neon-cyan to-neon-violet text-ink-900">
                <Icon name="sparkles" size={18} />
              </span>
              <div className="text-sm font-semibold text-white">World Assistant</div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="ml-auto text-slate-400 hover:text-white"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (query.trim()) run(query);
              }}
              className="relative"
            >
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Icon name="search" size={18} />
              </span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask: “Show AI projects”, “C++ experience”, “How to contact?”"
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-neon-cyan/60 focus:outline-none"
              />
            </form>

            <AnimatePresence mode="wait">
              {reply && (
                <motion.div
                  key={reply}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 flex items-start gap-2 rounded-xl border border-neon-cyan/30 bg-neon-cyan/5 p-3 text-sm text-slate-200"
                >
                  <Icon name="route" size={16} className="mt-0.5 flex-shrink-0 text-neon-cyan" />
                  <span>{reply}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-3 flex flex-wrap gap-2">
              {chips.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setQuery(s);
                    run(s);
                  }}
                  onPointerEnter={() => audio.play('hover')}
                  className="chip transition hover:border-neon-cyan/60 hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
