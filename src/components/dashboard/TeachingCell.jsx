import styles from './TeachingCell.module.css';

function formatCourseLevel(level = '') {
  const upper = level.toUpperCase();
  if (upper.includes('PG') || upper.includes('7')) return 'Postgraduate';
  if (upper.includes('UG') || upper.includes('6')) return 'Undergraduate';
  return level;
}

export default function TeachingCell({ teaching = {} }) {
  const { current = [], past = [], workshops = [] } = teaching;

  return (
    <div className={styles.grid}>
      {/* Card 1: Current Courses */}
      <section className={styles.card} aria-labelledby="teaching-current-heading">
        <h3 id="teaching-current-heading" className={styles.cardTitle}>
          Current Courses
        </h3>
        <ul className={styles.courseList}>
          {current.map((course) => (
            <li key={course.name} className={styles.courseItem}>
              <span className={styles.courseName}>{course.name}</span>
              {course.level && (
                <span className={styles.levelTag}>{formatCourseLevel(course.level)}</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Card 2: Workshops & Training */}
      <section className={styles.card} aria-labelledby="teaching-workshops-heading">
        <h3 id="teaching-workshops-heading" className={styles.cardTitle}>
          Workshops &amp; Training
        </h3>
        <div className={styles.workshopsList}>
          {workshops.map((ws) => (
            <div key={ws.name} className={styles.workshopItem}>
              <h4 className={styles.workshopName}>{ws.name}</h4>
              <p className={styles.workshopMeta}>{ws.meta}</p>
              {ws.link && (
                <a
                  href={ws.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.courseLink}
                >
                  View course ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Card 3: Supervision & Past Teaching */}
      <section className={styles.card} aria-labelledby="teaching-supervision-heading">
        <h3 id="teaching-supervision-heading" className={styles.cardTitle}>
          Supervision &amp; Past Teaching
        </h3>
        <p className={styles.highlightStat}>
          ~50 undergraduate &amp; postgraduate projects supervised
        </p>
        <p className={styles.fellowshipNote}>
          Fellow of the Higher Education Academy (FHEA)
        </p>

        {past.length > 0 && (
          <div className={styles.pastSection}>
            <span className={styles.pastLabel}>Previously taught</span>
            <div className={styles.pastTags}>
              {past.map((course) => (
                <span key={course} className={styles.pastTag}>
                  {course}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
