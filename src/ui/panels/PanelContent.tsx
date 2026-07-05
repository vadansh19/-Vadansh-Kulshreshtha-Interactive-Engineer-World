import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Zone } from '@/types';
import { portfolio } from '@/data/portfolio';
import { useGameStore } from '@/store/useGameStore';
import { audio } from '@/audio/AudioManager';
import { withBase } from '@/utils/paths';
import { StatCounter } from '../StatCounter';
import { Icon, type IconName } from '../Icon';
import { Section, Bullets, Tags, Meter } from './PanelKit';

/** Dispatches to the correct content renderer for the open zone. */
export function PanelContent({ zone }: { zone: Zone }) {
  switch (zone.kind) {
    case 'about':
      return <AboutPanel accent={zone.color} />;
    case 'experience':
      return <ExperiencePanel accent={zone.color} />;
    case 'projects':
      return <ProjectsPanel accent={zone.color} />;
    case 'skills':
      return <SkillsPanel accent={zone.color} />;
    case 'education':
      return <EducationPanel accent={zone.color} />;
    case 'achievements':
      return <AchievementsPanel accent={zone.color} />;
    case 'contact':
      return <ContactPanel accent={zone.color} />;
    case 'interview':
      return <InterviewPanel accent={zone.color} />;
    default:
      return null;
  }
}

/* -------------------------------------------------------------------------- */

function AboutPanel({ accent }: { accent: string }) {
  return (
    <div>
      <Section>
        <p className="text-sm leading-relaxed text-slate-300">{portfolio.summary}</p>
      </Section>
      <Section title="By the numbers">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {portfolio.stats.map((s) => (
            <StatCounter key={s.id} stat={s} accent={accent} />
          ))}
        </div>
      </Section>
      <Section title="Languages" delay={0.2}>
        <Tags items={portfolio.languages} accent={accent} />
      </Section>
    </div>
  );
}

function ExperiencePanel({ accent }: { accent: string }) {
  return (
    <div className="relative">
      {/* Timeline spine */}
      <div className="absolute bottom-2 left-[7px] top-2 w-px bg-white/10" />
      {portfolio.experience.map((exp, i) => (
        <Section key={exp.id} delay={i * 0.08}>
          <div className="relative pl-8">
            <span
              className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2"
              style={{ borderColor: accent, background: '#0a0f1e', boxShadow: `0 0 10px ${accent}` }}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h4 className="text-base font-semibold text-white">{exp.company}</h4>
              <span className="font-mono text-xs text-slate-400">{exp.period}</span>
            </div>
            <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="text-sm font-medium" style={{ color: accent }}>
                {exp.role}
              </span>
              <span className="text-xs text-slate-500">{exp.location}</span>
            </div>
            <div className="mb-3 mt-2">
              <Tags items={exp.tags} accent={accent} />
            </div>
            <Bullets items={exp.highlights} accent={accent} />
          </div>
        </Section>
      ))}
    </div>
  );
}

function ArchitectureDiagram({ accent }: { accent: string }) {
  const steps = ['Upload', 'AWS Textract OCR', 'Embeddings', 'pgvector', 'LLM · RAG', 'Answer'];
  return (
    <div className="glass overflow-x-auto rounded-xl p-4 scroll-slim">
      <div className="flex min-w-max items-center gap-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className="rounded-lg border px-3 py-2 text-center text-xs font-medium text-slate-100"
              style={{ borderColor: `${accent}55`, background: `${accent}10` }}
            >
              {s}
            </div>
            {i < steps.length - 1 && <span style={{ color: accent }}>→</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectsPanel({ accent }: { accent: string }) {
  return (
    <div>
      {portfolio.projects.map((p, i) => (
        <div key={p.id} className={i > 0 ? 'mt-8 border-t border-white/10 pt-8' : ''}>
          <Section>
            <h4 className="text-lg font-semibold text-white">{p.name}</h4>
            <p className="mt-1 text-sm" style={{ color: accent }}>
              {p.tagline}
            </p>
            <div className="mt-3">
              <Tags items={p.stack} accent={accent} />
            </div>
          </Section>

          <Section title="Architecture" delay={0.1}>
            <ArchitectureDiagram accent={accent} />
          </Section>

          <div className="grid gap-4 sm:grid-cols-2">
            <Section title="Problem" delay={0.15}>
              <p className="text-sm leading-relaxed text-slate-300">{p.problem}</p>
            </Section>
            <Section title="Solution" delay={0.2}>
              <p className="text-sm leading-relaxed text-slate-300">{p.solution}</p>
            </Section>
          </div>

          <Section title="Highlights" delay={0.25}>
            <Bullets items={p.highlights} accent={accent} />
          </Section>

          <Section title="Impact" delay={0.3}>
            <div className="flex flex-wrap gap-2">
              {p.impact.map((im) => (
                <span
                  key={im}
                  className="rounded-lg border px-3 py-2 text-xs text-slate-200"
                  style={{ borderColor: `${accent}44`, background: `${accent}12` }}
                >
                  {im}
                </span>
              ))}
            </div>
          </Section>

          {(p.github || p.demo) && (
            <div className="flex flex-wrap gap-3">
              {p.github && (
                <LinkButton href={p.github} icon="github" label="View Code" accent={accent} />
              )}
              {p.demo && <LinkButton href={p.demo} icon="external" label="Live Demo" accent={accent} />}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function SkillsPanel({ accent }: { accent: string }) {
  const ordered = [...portfolio.skills].sort((a, b) => b.level - a.level);
  return (
    <div>
      <Section>
        <p className="text-sm text-slate-400">
          Floors of the tower, tallest first — the higher the floor, the deeper the expertise.
        </p>
      </Section>
      {ordered.map((cat, i) => (
        <Section key={cat.id} delay={i * 0.06}>
          <div className="mb-3">
            <Meter label={cat.name} value={cat.level} accent={accent} />
          </div>
          <Tags items={cat.skills} accent={accent} />
        </Section>
      ))}
    </div>
  );
}

function EducationPanel({ accent }: { accent: string }) {
  return (
    <div>
      {portfolio.education.map((e, i) => (
        <Section key={e.id} delay={i * 0.08}>
          <div className="glass rounded-xl p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h4 className="text-base font-semibold text-white">{e.institution}</h4>
              <span className="font-mono text-xs text-slate-400">{e.period}</span>
            </div>
            <p className="mt-1 text-sm" style={{ color: accent }}>
              {e.degree}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
              <span>{e.location}</span>
              {e.detail && (
                <span className="rounded-md px-2 py-0.5" style={{ background: `${accent}18`, color: accent }}>
                  {e.detail}
                </span>
              )}
            </div>
          </div>
        </Section>
      ))}
    </div>
  );
}

function AchievementsPanel({ accent }: { accent: string }) {
  const [burst, setBurst] = useState<string | null>(null);
  return (
    <div className="space-y-3">
      {portfolio.achievements.map((a, i) => (
        <motion.button
          key={a.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          onClick={() => {
            audio.play('achievement');
            setBurst(a.id);
            window.setTimeout(() => setBurst((b) => (b === a.id ? null : b)), 900);
          }}
          className="glass relative block w-full overflow-hidden rounded-xl p-4 text-left transition hover:border-white/20"
        >
          <div className="flex items-start gap-3">
            <span
              className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg"
              style={{ background: `${accent}1f`, color: accent }}
            >
              <Icon name="trophy" size={20} />
            </span>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-white">{a.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{a.detail}</p>
              {a.metric && (
                <div className="mt-2">
                  <StatCounter stat={{ id: a.id, ...a.metric }} accent={accent} />
                </div>
              )}
            </div>
          </div>
          {burst === a.id && <ParticleBurst accent={accent} />}
        </motion.button>
      ))}
    </div>
  );
}

function ParticleBurst({ accent }: { accent: string }) {
  const particles = Array.from({ length: 14 });
  return (
    <div className="pointer-events-none absolute right-6 top-6">
      {particles.map((_, i) => {
        const angle = (i / particles.length) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full"
            style={{ background: accent }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos(angle) * 46,
              y: Math.sin(angle) * 46,
              opacity: 0,
              scale: 0.4,
            }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        );
      })}
    </div>
  );
}

function ContactPanel({ accent }: { accent: string }) {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      audio.play('click');
      window.setTimeout(() => setCopied((c) => (c === id ? null : c)), 1600);
    } catch {
      audio.play('error');
    }
  };

  return (
    <div>
      <Section>
        <div className="glass rounded-xl p-4 font-mono text-xs text-slate-400">
          <span style={{ color: accent }}>vadansh@world</span>:~$ echo &quot;let&apos;s build something&quot;
        </div>
      </Section>
      <div className="space-y-2.5">
        {portfolio.contacts.map((c, i) => {
          const href = c.icon === 'resume' ? withBase(c.href) : c.href;
          const isCopied = copied === c.id;
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass flex items-center gap-3 rounded-xl p-3"
            >
              <span
                className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg"
                style={{ background: `${accent}1f`, color: accent }}
              >
                <Icon name={c.icon as IconName} size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-xs text-slate-400">{c.label}</div>
                <div className="truncate text-sm text-slate-100">{c.value}</div>
              </div>
              <div className="flex flex-shrink-0 gap-2">
                {c.copyable && (
                  <button
                    aria-label={`Copy ${c.label}`}
                    onClick={() => copy(c.id, c.value)}
                    onPointerEnter={() => audio.play('hover')}
                    className="btn h-9 px-3"
                  >
                    <Icon name={isCopied ? 'check' : 'copy'} size={16} />
                    <span className="hidden sm:inline">{isCopied ? 'Copied' : 'Copy'}</span>
                  </button>
                )}
                <a
                  href={href}
                  target={c.icon === 'resume' ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  {...(c.icon === 'resume' ? { download: c.value } : {})}
                  onClick={() => audio.play('click')}
                  onPointerEnter={() => audio.play('hover')}
                  className="btn h-9 px-3"
                  style={{ borderColor: `${accent}55` }}
                >
                  <Icon name={c.icon === 'resume' ? 'resume' : 'external'} size={16} />
                  <span className="hidden sm:inline">{c.icon === 'resume' ? 'Download' : 'Open'}</span>
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function InterviewPanel({ accent }: { accent: string }) {
  const navigateTo = useGameStore((s) => s.navigateTo);
  const closeZone = useGameStore((s) => s.closeZone);

  const jump = (zoneId: string) => {
    audio.play('nav');
    closeZone();
    window.setTimeout(() => navigateTo(zoneId), 250);
  };

  const resume = portfolio.contacts.find((c) => c.icon === 'resume');
  const linkedin = portfolio.contacts.find((c) => c.icon === 'linkedin');
  const github = portfolio.contacts.find((c) => c.icon === 'github');

  return (
    <div>
      <Section>
        <p className="text-sm leading-relaxed text-slate-300">{portfolio.summary}</p>
      </Section>

      <Section title="At a glance">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {portfolio.stats.slice(0, 6).map((s) => (
            <StatCounter key={s.id} stat={s} accent={accent} />
          ))}
        </div>
      </Section>

      <Section title="Fast navigation" delay={0.15}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {[
            { id: 'experience', label: 'Experience', icon: 'route' as IconName },
            { id: 'projects', label: 'Projects', icon: 'box' as IconName },
            { id: 'skills', label: 'Skills', icon: 'layers' as IconName },
            { id: 'achievements', label: 'Achievements', icon: 'trophy' as IconName },
            { id: 'education', label: 'Education', icon: 'cap' as IconName },
            { id: 'contact', label: 'Contact', icon: 'signal' as IconName },
          ].map((b) => (
            <button
              key={b.id}
              onClick={() => jump(b.id)}
              onPointerEnter={() => audio.play('hover')}
              className="btn justify-start"
            >
              <Icon name={b.icon} size={16} />
              {b.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Direct links" delay={0.2}>
        <div className="flex flex-wrap gap-3">
          {resume && (
            <LinkButton href={withBase(resume.href)} icon="resume" label="Download Résumé" accent={accent} download={resume.value} />
          )}
          {linkedin && <LinkButton href={linkedin.href} icon="linkedin" label="LinkedIn" accent={accent} />}
          {github && <LinkButton href={github.href} icon="github" label="GitHub" accent={accent} />}
        </div>
      </Section>
    </div>
  );
}

function LinkButton({
  href,
  icon,
  label,
  accent,
  download,
}: {
  href: string;
  icon: IconName;
  label: string;
  accent: string;
  download?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...(download ? { download } : {})}
      onClick={() => audio.play('click')}
      onPointerEnter={() => audio.play('hover')}
      className="btn"
      style={{ borderColor: `${accent}55` }}
    >
      <Icon name={icon} size={16} />
      {label}
    </a>
  );
}
