import { leadership, teaching } from '../../data/content';

export default function TeachingServiceTab() {
  return (
    <>
      <article className="paper-card">
        <div className="card-header">
          <h2 className="card-title">Teaching &amp; Workshops</h2>
          <span className="card-meta">UWE Bristol · FHEA</span>
        </div>

        <div className="subsection">
          <h3 className="section-subhead">Current Modules</h3>
          <div className="clean-rows">
            {teaching.current.map((m) => (
              <div key={m.name} className="clean-row">
                <span className="clean-row-title">{m.name}</span>
                <span className="clean-row-meta">{m.level}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="subsection">
          <h3 className="section-subhead">Workshops</h3>
          <div className="clean-rows">
            {teaching.workshops.map((w) => (
              <div key={w.name} className="clean-row">
                <div>
                  <div className="clean-row-title">{w.name}</div>
                  <div className="clean-row-sub">{w.meta}</div>
                </div>
                <a
                  className="doi-link"
                  href={w.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Course ↗
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="subsection">
          <h3 className="section-subhead">Previous Modules</h3>
          <div className="tag-row">
            {teaching.past.map((name) => (
              <span key={name} className="quiet-tag">
                {name}
              </span>
            ))}
          </div>
        </div>

        <div className="subsection">
          <h3 className="section-subhead">Supervision</h3>
          <div className="clean-row-sub">{teaching.supervisions}</div>
        </div>
      </article>

      <article className="paper-card">
        <div className="card-header">
          <h2 className="card-title">Leadership &amp; Scholarly Service</h2>
          <span className="card-meta">{leadership.length} roles</span>
        </div>

        <div className="clean-rows">
          {leadership.map((item) => (
            <div key={item.id} className="service-row">
              <div className="service-role">{item.role}</div>
              <div>
                <div className="service-org">{item.org}</div>
                <div className="service-detail">{item.detail}</div>
                {item.link && (
                  <a
                    className="inline-link"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.linkLabel || 'View'} ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </article>
    </>
  );
}
