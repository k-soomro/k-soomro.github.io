import SectionWrapper from '../SectionWrapper';
import { bio, profile } from '../../data/content';
import styles from './About.module.css';

/**
 * Parses inline markdown links `[label](url)` and `*italic*` spans into React nodes.
 */
function renderInlineMarkdown(text) {
  const parts = [];
  const tokenRegex = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|\*([^*]+)\*/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (match[1] !== undefined) {
      parts.push(
        <a
          key={key++}
          href={match[2]}
          className={styles.link}
          target="_blank"
          rel="noreferrer"
        >
          {match[1]}
        </a>
      );
    } else if (match[3] !== undefined) {
      parts.push(<em key={key++}>{match[3]}</em>);
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export default function About() {
  return (
    <SectionWrapper id="about" title="About">
      {bio.split('\n\n').map((para, i) => (
        <p key={i} className={styles.bio}>{renderInlineMarkdown(para)}</p>
      ))}
      <div className={styles.chips}>
        {profile.credentials.map((c) => (
          <span key={c} className={styles.chip}>{c}</span>
        ))}
      </div>
    </SectionWrapper>
  );
}
