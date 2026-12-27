import { useMemo, useState } from 'react';
import { Cpu, Globe, GraduationCap, HeartPulse } from 'lucide-react';
import styles from './AboutCell.module.css';

const INLINE_TOKEN_RE = /(\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g;
const LINK_RE = /^\[([^\]]+)\]\(([^)]+)\)$/;

function renderInlineMarkdown(text) {
  const parts = text.split(INLINE_TOKEN_RE);
  return parts.map((part, idx) => {
    if (!part) return null;

    const linkMatch = part.match(LINK_RE);
    if (linkMatch) {
      const [, label, rawUrl] = linkMatch;
      const isSafeUrl = /^https?:\/\//i.test(rawUrl);
      if (isSafeUrl) {
        return (
          <a
            key={`link-${idx}`}
            href={rawUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.inlineLink}
          >
            {label}
          </a>
        );
      }
      return label;
    }

    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={`em-${idx}`} className={styles.inlineEm}>
          {part.slice(1, -1)}
        </em>
      );
    }

    return part;
  });
}

const GLANCE_CARDS = [
  {
    id: 'credentials',
    title: 'Background & Credentials',
    icon: GraduationCap,
    body: 'BE in Computer Software Engineering (NUST), PhD in Computer Science (UWE Bristol), and Fellow of the Higher Education Academy (FHEA). Associate Professor of Artificial Intelligence at UWE Bristol.',
  },
  {
    id: 'research',
    title: 'Research Focus',
    icon: Cpu,
    body: 'Bridges generative AI, large language models, deep learning, and natural language processing with digital twins, smart cities, urban informatics, and participatory civic governance.',
  },
  {
    id: 'impact',
    title: 'Civic & Funded Impact',
    icon: Globe,
    body: 'Sustained portfolio across EU and UK programmes (EU FP7, Horizon 2020, Horizon Europe GREENGAGE, British Council, and Innovate UK ML KTPs), alongside Co-Network Lead of AI-SPRINT, NeurIPS 2026 Area Chair, EPSRC Peer Review College, and ADR UK Study Advisor.',
  },
  {
    id: 'teaching',
    title: 'Teaching & NHS Experience',
    icon: HeartPulse,
    body: 'Former NHS Data Scientist supporting patient-care quality improvement. Teaches Business Intelligence Data Mining & Visualisation across undergraduate and postgraduate programmes, and has supervised approximately 50 student dissertations.',
  },
];

export default function AboutCell({ bio = '' }) {
  const [activeTab, setActiveTab] = useState('full');

  const paragraphs = useMemo(
    () =>
      bio
        .split(/\n\n+/)
        .map((p) => p.trim())
        .filter(Boolean),
    [bio],
  );

  return (
    <div className={styles.wrapper}>
      <div className={styles.toggleRow}>
        <div className={styles.pillToggle} role="tablist" aria-label="Biography view">
          <button
            type="button"
            role="tab"
            id="tab-full-bio"
            aria-selected={activeTab === 'full'}
            aria-controls="panel-full-bio"
            className={`${styles.pillButton} ${activeTab === 'full' ? styles.pillActive : ''}`}
            onClick={() => setActiveTab('full')}
          >
            Full Biography
          </button>

          <button
            type="button"
            role="tab"
            id="tab-at-a-glance"
            aria-selected={activeTab === 'glance'}
            aria-controls="panel-at-a-glance"
            className={`${styles.pillButton} ${activeTab === 'glance' ? styles.pillActive : ''}`}
            onClick={() => setActiveTab('glance')}
          >
            At a Glance
          </button>
        </div>
      </div>

      {activeTab === 'glance' && (
        <div
          id="panel-at-a-glance"
          role="tabpanel"
          aria-labelledby="tab-at-a-glance"
          className={styles.glanceGrid}
        >
          {GLANCE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.id} className={styles.glanceCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardIconWrap} aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                </div>
                <p className={styles.cardBody}>{card.body}</p>
              </article>
            );
          })}
        </div>
      )}

      {activeTab === 'full' && (
        <div
          id="panel-full-bio"
          role="tabpanel"
          aria-labelledby="tab-full-bio"
          className={styles.prosePanel}
        >
          <div className={styles.proseBody}>
            {paragraphs.map((para, idx) => (
              <p key={idx} className={styles.paragraph}>
                {renderInlineMarkdown(para)}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
