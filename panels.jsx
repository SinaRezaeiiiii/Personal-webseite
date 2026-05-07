// panels.jsx — shared detail panel that slides in from the right.
// Each field id maps to a renderer. External fields just open a tab.

const { useEffect, useState } = React;

function Panel({ open, fieldId, onClose, theme, openStyle = 'side' }) {
  // Lock body scroll while open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  // Esc to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const t = theme || {};
  const bg = t.panelBg || '#fbf9f4';
  const fg = t.panelFg || '#1a1612';
  const muted = t.panelMuted || 'rgba(26,22,18,0.55)';
  const accent = t.accent || '#b8533a';
  const border = t.panelBorder || 'rgba(26,22,18,0.10)';

  const c = { bg, fg, muted, accent, border };
  const content = open ? renderContent(fieldId, c) : null;
  const label = fieldLabel(fieldId);

  // Container shape per style
  const containerStyle = (() => {
    if (openStyle === 'modal') {
      return {
        position: 'absolute',
        top: '50%', left: '50%',
        width: 'min(720px, 92vw)',
        maxHeight: '86vh',
        background: bg, color: fg,
        borderRadius: 14,
        boxShadow: '0 30px 80px rgba(20,16,12,0.32)',
        transform: open
          ? 'translate(-50%, -50%) scale(1)'
          : 'translate(-50%, -46%) scale(0.96)',
        opacity: open ? 1 : 0,
        transition: 'transform .32s cubic-bezier(.2,.7,.2,1), opacity .28s ease',
        display: 'flex', flexDirection: 'column',
        border: `1px solid ${border}`,
        overflow: 'hidden',
      };
    }
    if (openStyle === 'card') {
      return {
        position: 'absolute',
        top: '50%', left: '50%',
        width: 'min(560px, 88vw)',
        maxHeight: '78vh',
        background: bg, color: fg,
        borderRadius: 4,
        border: `2px solid ${fg}`,
        boxShadow: `12px 12px 0 ${accent}`,
        transform: open
          ? 'translate(-50%, -50%) rotate(0deg)'
          : 'translate(-50%, -48%) rotate(-1deg)',
        opacity: open ? 1 : 0,
        transition: 'transform .3s cubic-bezier(.2,.7,.2,1), opacity .24s ease',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      };
    }
    if (openStyle === 'bottom-sheet') {
      return {
        position: 'absolute', left: 0, right: 0, bottom: 0,
        height: 'min(86vh, 760px)',
        background: bg, color: fg,
        borderTopLeftRadius: 22, borderTopRightRadius: 22,
        boxShadow: '0 -20px 60px rgba(20,16,12,0.28)',
        transform: open ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform .4s cubic-bezier(.2,.7,.2,1)',
        display: 'flex', flexDirection: 'column',
        borderTop: `1px solid ${border}`,
      };
    }
    if (openStyle === 'split') {
      return {
        position: 'absolute', top: 0, right: 0, bottom: 0,
        width: '52vw', minWidth: 520,
        background: bg, color: fg,
        boxShadow: '-30px 0 60px rgba(20,16,12,0.10)',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform .42s cubic-bezier(.2,.7,.2,1)',
        display: 'flex', flexDirection: 'column',
        borderLeft: `1px solid ${border}`,
      };
    }
    if (openStyle === 'fullpage') {
      return {
        position: 'absolute', inset: 0,
        background: bg, color: fg,
        transform: open ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform .42s cubic-bezier(.2,.7,.2,1)',
        display: 'flex', flexDirection: 'column',
      };
    }
    // side (default)
    return {
      position: 'absolute', top: 0, right: 0, bottom: 0,
      width: 'min(560px, 92vw)',
      background: bg, color: fg,
      boxShadow: '-30px 0 80px rgba(20,16,12,0.18)',
      transform: open ? 'translateX(0)' : 'translateX(100%)',
      transition: 'transform .36s cubic-bezier(.2,.7,.2,1)',
      display: 'flex', flexDirection: 'column',
      borderLeft: `1px solid ${border}`,
    };
  })();

  // Scrim opacity per style — fullpage and split have no scrim
  const noScrim = openStyle === 'fullpage' || openStyle === 'split';
  const scrimOpacity = noScrim ? 0 : (open ? 1 : 0);
  const scrimColor =
    openStyle === 'modal' ? 'rgba(20,16,12,0.45)' :
    openStyle === 'card'  ? 'rgba(20,16,12,0.50)' :
    openStyle === 'bottom-sheet' ? 'rgba(20,16,12,0.40)' :
                            'rgba(20,16,12,0.32)';

  // Inner padding per style
  const bodyPad =
    openStyle === 'fullpage' ? '40px clamp(32px, 8vw, 120px) 80px' :
    openStyle === 'modal'    ? '32px 36px 40px' :
    openStyle === 'card'     ? '24px 28px 32px' :
    openStyle === 'bottom-sheet' ? '28px clamp(24px, 6vw, 80px) 60px' :
                               '28px 32px 56px';

  // Header — fullpage has a wider, sticky-ish bar; modal is compact
  const headerPad =
    openStyle === 'fullpage' ? '22px clamp(32px, 8vw, 120px)' :
    openStyle === 'modal'    ? '20px 28px' :
    openStyle === 'card'     ? '16px 22px' :
    openStyle === 'bottom-sheet' ? '20px clamp(24px, 6vw, 80px)' :
                               '22px 28px';

  return ReactDOM.createPortal(
    <div
      aria-hidden={!open}
      style={{
        position: 'fixed', inset: 0, zIndex: 50,
        pointerEvents: open ? 'auto' : 'none',
      }}
    >
      {/* scrim */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute', inset: 0,
          background: scrimColor,
          opacity: scrimOpacity,
          transition: 'opacity .28s ease',
        }}
      />
      <aside style={containerStyle}>
        <header style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: headerPad, borderBottom: `1px solid ${border}`,
          flex: 'none',
        }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: muted }}>
            {label}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              border: `1px solid ${border}`, background: 'transparent', color: fg,
              width: 32, height: 32, borderRadius: 999, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, fontFamily: 'inherit',
            }}
          >×</button>
        </header>
        <div style={{
          flex: 1, overflow: 'auto', padding: bodyPad,
          // On fullpage, center-cap content width for readability
          ...(openStyle === 'fullpage'
            ? { display: 'flex', justifyContent: 'center' }
            : {}),
        }}>
          {openStyle === 'fullpage'
            ? <div style={{ width: '100%', maxWidth: 760 }}>{content}</div>
            : content}
        </div>
      </aside>
    </div>,
    document.body
  );
}

function renderContent(id, c) {
  // Project detail pages: id like "project:android-agent"
  if (id && id.startsWith('project:')) {
    const projId = id.slice(8);
    const proj = SITE_DATA.projects.find(p => p.id === projId);
    return proj ? <ProjectDetailPanel c={c} proj={proj} /> : null;
  }
  switch (id) {
    case 'projects': return <ProjectsPanel c={c} />;
    case 'cv':       return <CVPanel c={c} />;
    case 'email':    return <EmailPanel c={c} />;
    case 'linkedin': return <ExternalPanel c={c} kind="LinkedIn" url={SITE_DATA.links.linkedin} />;
    case 'github':   return <ExternalPanel c={c} kind="GitHub"   url={SITE_DATA.links.github} />;
    default: return null;
  }
}

function fieldLabel(id) {
  if (id && id.startsWith('project:')) {
    const proj = SITE_DATA.projects.find(p => p.id === id.slice(8));
    return proj ? `Projects · ${proj.title}` : 'Project';
  }
  const f = (window.SITE_DATA?.fields || []).find(f => f.id === id);
  return f ? f.label : '';
}

// ── Section helpers ───────────────────────────────────────────
function Heading({ kicker, title, c }) {
  return (
    <header style={{ marginBottom: 28 }}>
      {kicker && (
        <div style={{
          fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: c.muted, marginBottom: 10,
        }}>{kicker}</div>
      )}
      <h2 style={{
        margin: 0,
        fontFamily: '"Newsreader", serif',
        fontWeight: 400, fontSize: 38, lineHeight: 1.05,
        letterSpacing: '-0.01em',
      }}>{title}</h2>
    </header>
  );
}

// ── Projects ──────────────────────────────────────────────────
function ProjectsPanel({ c }) {
  const openProject = (id) => {
    // Use the global setter exposed by App
    window.__openField?.('project:' + id);
  };
  return (
    <div>
      <Heading kicker="Selected work · click any card" title="Projects" c={c} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {SITE_DATA.projects.map((p, i) => (
          <button
            key={p.id}
            onClick={() => openProject(p.id)}
            style={{
              textAlign: 'left', cursor: 'pointer',
              padding: '20px 22px',
              background: '#fff',
              border: `1px solid ${c.border}`,
              borderRadius: 10,
              position: 'relative',
              fontFamily: 'inherit', color: c.fg,
              transition: 'border-color .15s, transform .15s, box-shadow .15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = c.accent;
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(20,16,12,0.06)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = c.border;
              e.currentTarget.style.transform = '';
              e.currentTarget.style.boxShadow = '';
            }}
          >
            <div style={{
              position: 'absolute', top: 18, right: 22,
              fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
              color: c.muted, letterSpacing: '0.06em',
            }}>{String(i + 1).padStart(2, '0')} →</div>
            <div style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
              color: c.muted, letterSpacing: '0.12em', textTransform: 'uppercase',
              marginBottom: 6,
            }}>{p.period}</div>
            <h3 style={{
              margin: '0 0 10px',
              fontFamily: '"Newsreader", serif', fontWeight: 500,
              fontSize: 22, lineHeight: 1.2, letterSpacing: '-0.005em',
              paddingRight: 40,
            }}>{p.title}</h3>
            <p style={{ margin: '0 0 10px', fontSize: 14.5, lineHeight: 1.55, color: c.fg }}>{p.blurb}</p>
            <p style={{
              margin: '0 0 14px', fontSize: 14, lineHeight: 1.5,
              color: c.accent, fontWeight: 500,
              fontFamily: '"Inter", system-ui, sans-serif',
            }}>→ {p.result}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {p.tags.map(t => (
                <span key={t} style={{
                  fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
                  color: c.muted, padding: '3px 8px',
                  border: `1px solid ${c.border}`, borderRadius: 999,
                }}>{t}</span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Project detail page ───────────────────────────────────────
function ProjectDetailPanel({ c, proj }) {
  return (
    <div>
      <button
        onClick={() => window.__openField?.('projects')}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'transparent', cursor: 'pointer',
          color: c.fg,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase',
          padding: '8px 14px',
          border: `1px solid ${c.border}`,
          borderRadius: 999,
          marginBottom: 22,
          transition: 'border-color .15s, color .15s, background .15s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = c.accent;
          e.currentTarget.style.color = c.accent;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = c.border;
          e.currentTarget.style.color = c.fg;
        }}
      >
        <span style={{ fontSize: 14 }}>←</span>
        <span>All projects</span>
      </button>

      <div style={{
        fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
        letterSpacing: '0.22em', textTransform: 'uppercase',
        color: c.muted, marginBottom: 10,
      }}>{proj.period}</div>
      <h2 style={{
        margin: '0 0 14px',
        fontFamily: '"Newsreader", serif',
        fontWeight: 400, fontSize: 36, lineHeight: 1.08,
        letterSpacing: '-0.015em',
      }}>{proj.title}</h2>
      <p style={{ margin: '0 0 8px', fontSize: 16, lineHeight: 1.55, color: c.fg, opacity: 0.9 }}>
        {proj.blurb}
      </p>
      <p style={{
        margin: '0 0 22px', fontSize: 15.5, lineHeight: 1.5,
        color: c.accent, fontWeight: 500,
        fontFamily: '"Inter", system-ui, sans-serif',
      }}>→ {proj.result}</p>

      {/* Meta */}
      <div style={{
        display: 'grid', gridTemplateColumns: '90px 1fr', rowGap: 8, columnGap: 14,
        padding: '16px 0', borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}`,
        fontSize: 13, marginBottom: 22,
      }}>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: c.muted, letterSpacing: '0.12em', textTransform: 'uppercase', paddingTop: 2 }}>Role</div>
        <div>{proj.role}</div>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: c.muted, letterSpacing: '0.12em', textTransform: 'uppercase', paddingTop: 2 }}>Stack</div>
        <div>{proj.stack}</div>
      </div>

      {/* Image slots — user-fillable, optional */}
      {proj.images > 0 && (
        <div style={{ marginBottom: 24 }}>
          <div style={{
            fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: c.muted, marginBottom: 10,
          }}>Images <span style={{ textTransform: 'none', letterSpacing: 0, fontStyle: 'italic', opacity: 0.7 }}>· optional · drag a file onto a slot</span></div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: proj.images === 1 ? '1fr' : 'repeat(2, 1fr)',
            gap: 10,
          }}>
            {Array.from({ length: proj.images }).map((_, i) => (
              <div key={i} style={{
                aspectRatio: '4 / 3', borderRadius: 8, overflow: 'hidden',
                border: `1px dashed ${c.border}`,
              }}>
                <image-slot
                  id={`${proj.id}-img-${i}`}
                  shape="rounded"
                  radius="8"
                  placeholder={i === 0 ? "Hero shot" : `Screenshot ${i + 1}`}
                  style={{ width: '100%', height: '100%' }}
                ></image-slot>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sections */}
      {proj.sections?.map(s => (
        <div key={s.heading} style={{ marginBottom: 18 }}>
          <h3 style={{
            margin: '0 0 8px',
            fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: c.muted, fontWeight: 500,
          }}>{s.heading}</h3>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: c.fg }}>{s.body}</p>
        </div>
      ))}

      {/* Tags */}
      {proj.tags?.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 22 }}>
          {proj.tags.map(t => (
            <span key={t} style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
              color: c.muted, padding: '3px 8px',
              border: `1px solid ${c.border}`, borderRadius: 999,
            }}>{t}</span>
          ))}
        </div>
      )}

      {/* Links — only render filled-in ones */}
      {proj.links?.some(l => l.url) && (
        <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {proj.links.filter(l => l.url).map(l => (
            <a key={l.label} href={l.url} target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '10px 16px', borderRadius: 999,
              background: c.accent, color: '#fff', textDecoration: 'none',
              fontSize: 13, fontWeight: 500,
            }}>{l.label} ↗</a>
          ))}
        </div>
      )}
    </div>
  );
}

// ── CV ────────────────────────────────────────────────────────
function CVPanel({ c }) {
  const cv = SITE_DATA.cv;
  return (
    <div>
      <Heading kicker="Curriculum Vitae · updated 2026" title="CV" c={c} />
      <CVSection title="Education" c={c}>
        {cv.education.map(e => (
          <CVRow key={e.school} when={e.when} where={e.where} c={c}>
            <div style={{ fontWeight: 500 }}>{e.school}</div>
            <div style={{ color: c.muted, fontStyle: 'italic', fontFamily: '"Instrument Serif", serif', fontSize: 16 }}>{e.detail}</div>
          </CVRow>
        ))}
      </CVSection>
      <CVSection title="Experience" c={c}>
        {cv.experience.map(e => (
          <CVRow key={e.role + e.org} when={e.when} where={e.where} c={c}>
            <div style={{ fontWeight: 500 }}>{e.role} <span style={{ color: c.muted, fontWeight: 400 }}>· {e.org}</span></div>
            <ul style={{ margin: '8px 0 0', paddingLeft: 18, color: c.fg, fontSize: 13.5, lineHeight: 1.55 }}>
              {e.bullets.map(b => <li key={b} style={{ marginBottom: 4 }}>{b}</li>)}
            </ul>
          </CVRow>
        ))}
      </CVSection>
      <CVSection title="Skills" c={c}>
        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', rowGap: 10, columnGap: 16, fontSize: 14 }}>
          {cv.skills.map(s => (
            <React.Fragment key={s.group}>
              <div style={{
                fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
                color: c.muted, letterSpacing: '0.08em', textTransform: 'uppercase',
                paddingTop: 2,
              }}>{s.group}</div>
              <div>{s.items}</div>
            </React.Fragment>
          ))}
        </div>
      </CVSection>
      <div style={{ marginTop: 32 }}>
        <a
          href={(window.__resources && window.__resources.cvPdf) || "assets/Sina_Rezaei_CV.pdf"}
          download="Sina_Rezaei_CV.pdf"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            fontFamily: '"JetBrains Mono", monospace', fontSize: 12,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            color: c.accent, textDecoration: 'none',
            padding: '12px 18px', border: `1px solid ${c.accent}`, borderRadius: 999,
          }}
        >↓ Download PDF</a>
      </div>
    </div>
  );
}

function CVSection({ title, children, c }) {
  return (
    <section style={{ marginBottom: 32 }}>
      <h3 style={{
        margin: '0 0 14px',
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase',
        color: c.muted, fontWeight: 500,
        paddingBottom: 8, borderBottom: `1px solid ${c.border}`,
      }}>{title}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>{children}</div>
    </section>
  );
}

function CVRow({ when, where, children, c }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', columnGap: 14, fontSize: 14, lineHeight: 1.45 }}>
      <div>{children}</div>
      <div style={{ textAlign: 'right', color: c.muted, fontSize: 12.5, whiteSpace: 'nowrap', paddingTop: 2 }}>
        <div>{when}</div>
        <div style={{ fontStyle: 'italic', fontFamily: '"Instrument Serif", serif', fontSize: 14 }}>{where}</div>
      </div>
    </div>
  );
}

// ── Email ─────────────────────────────────────────────────────
function EmailPanel({ c }) {
  const [copied, setCopied] = useState(false);
  const email = SITE_DATA.email;
  const copy = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div>
      <Heading title="Get in touch" c={c} />
      <p style={{ fontSize: 16, lineHeight: 1.6, color: c.fg, maxWidth: 440 }}>
        I'm always open to interesting projects — research collaborations
        or just a coffee in Munich.
      </p>
      <div style={{
        marginTop: 28,
        padding: '24px 26px',
        background: '#fff',
        border: `1px solid ${c.border}`, borderRadius: 12,
        display: 'flex', flexDirection: 'column', gap: 14,
      }}>
        <div style={{
          fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
          color: c.muted, letterSpacing: '0.18em', textTransform: 'uppercase',
        }}>Email</div>
        <div style={{
          fontFamily: '"Newsreader", serif', fontSize: 26,
          letterSpacing: '-0.005em',
        }}>{email}</div>
        <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
          <a href={`mailto:${email}`} style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '10px 16px', borderRadius: 999,
            background: c.accent, color: '#fff', textDecoration: 'none',
            fontSize: 13, fontWeight: 500,
          }}>Open in mail app →</a>
          <button onClick={copy} style={{
            padding: '10px 16px', borderRadius: 999,
            background: 'transparent', color: c.fg,
            border: `1px solid ${c.border}`, cursor: 'pointer',
            fontSize: 13, fontFamily: 'inherit',
          }}>{copied ? '✓ Copied' : 'Copy'}</button>
        </div>
      </div>
    </div>
  );
}

// ── External (LinkedIn / GitHub) ──────────────────────────────
function ExternalPanel({ c, kind, url }) {
  const display = url.replace(/^https?:\/\//, '');
  return (
    <div>
      <Heading kicker={`External · opens in ${kind}`} title={kind} c={c} />
      <p style={{ fontSize: 16, lineHeight: 1.6, color: c.fg, maxWidth: 440 }}>
        {kind === 'LinkedIn'
          ? "Full work history, recommendations, and a more polished version of what's on the CV."
          : "Open-source experiments, side projects, and the occasional dotfile."}
      </p>
      <a href={url} target="_blank" rel="noreferrer" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginTop: 24, padding: '20px 22px',
        background: '#fff', border: `1px solid ${c.border}`, borderRadius: 12,
        textDecoration: 'none', color: c.fg,
      }}>
        <div>
          <div style={{
            fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
            color: c.muted, letterSpacing: '0.18em', textTransform: 'uppercase',
            marginBottom: 6,
          }}>{kind}</div>
          <div style={{ fontFamily: '"Newsreader", serif', fontSize: 22 }}>{display}</div>
        </div>
        <div style={{
          width: 44, height: 44, borderRadius: 999,
          background: c.accent, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18,
        }}>↗</div>
      </a>
    </div>
  );
}

Object.assign(window, { Panel });
