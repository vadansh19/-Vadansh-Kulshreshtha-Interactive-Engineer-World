import { useGameStore } from '@/store/useGameStore';
import { audio } from '@/audio/AudioManager';
import { Icon, type IconName } from '../Icon';
import { portfolio } from '@/data/portfolio';

/** Top bar: identity badge (left) + quick toggles (right). */
export function TopBar() {
  const muted = useGameStore((s) => s.muted);
  const timeOfDay = useGameStore((s) => s.timeOfDay);
  const toggleMute = useGameStore((s) => s.toggleMute);
  const toggleTimeOfDay = useGameStore((s) => s.toggleTimeOfDay);
  const toggleHelp = useGameStore((s) => s.toggleHelp);
  const setAssistantOpen = useGameStore((s) => s.setAssistantOpen);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3 sm:p-4">
      {/* Identity */}
      <div className="glass pointer-events-auto flex items-center gap-3 rounded-2xl px-3 py-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-neon-cyan to-neon-violet text-ink-900">
          <Icon name="user" size={18} />
        </div>
        <div className="pr-1">
          <div className="text-sm font-semibold leading-tight text-white">{portfolio.name}</div>
          <div className="font-mono text-[10px] leading-tight text-neon-cyan">{portfolio.title}</div>
        </div>
      </div>

      {/* Toggles */}
      <div className="pointer-events-auto flex items-center gap-2">
        <IconButton
          label="Ask the assistant ( / )"
          icon="search"
          onClick={() => {
            audio.play('nav');
            setAssistantOpen(true);
          }}
          highlight
        />
        <IconButton
          label={timeOfDay === 'day' ? 'Switch to night ( N )' : 'Switch to day ( N )'}
          icon={timeOfDay === 'day' ? 'moon' : 'sun'}
          onClick={() => {
            audio.play('click');
            toggleTimeOfDay();
          }}
        />
        <IconButton
          label={muted ? 'Unmute ( M )' : 'Mute ( M )'}
          icon={muted ? 'mute' : 'volume'}
          onClick={() => {
            toggleMute();
            audio.setMuted(!muted);
            if (muted) audio.play('click');
          }}
        />
        <IconButton label="Help & controls ( H )" icon="help" onClick={() => {
          audio.play('click');
          toggleHelp();
        }} />
      </div>
    </div>
  );
}

function IconButton({
  label,
  icon,
  onClick,
  highlight,
}: {
  label: string;
  icon: IconName;
  onClick: () => void;
  highlight?: boolean;
}) {
  return (
    <button
      aria-label={label}
      title={label}
      onClick={onClick}
      onPointerEnter={() => audio.play('hover')}
      className={`glass grid h-10 w-10 place-items-center rounded-xl text-slate-200 transition hover:text-white ${
        highlight ? 'text-neon-cyan hover:shadow-glow' : ''
      }`}
    >
      <Icon name={icon} size={18} />
    </button>
  );
}
