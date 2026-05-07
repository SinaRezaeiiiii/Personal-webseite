// variants.jsx — three home-page layouts.

const SOCIAL_ICON = {
  linkedin: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zM9 9.5h3.8v1.6h.05c.53-.95 1.83-1.95 3.77-1.95 4.04 0 4.78 2.66 4.78 6.12V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.32-1.96 2.69V21H9.95V9.5z"/>
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.21c0 4.5 2.87 8.31 6.84 9.66.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.36-3.37-1.36-.46-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.55 2.34 1.1 2.91.84.09-.66.35-1.1.63-1.36-2.22-.26-4.55-1.13-4.55-5.04 0-1.11.39-2.02 1.03-2.74-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.74 0 3.92-2.34 4.78-4.57 5.03.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.04 10.04 0 0 0 22 12.21C22 6.58 17.52 2 12 2z"/>
    </svg>
  ),
  projects: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5"/>
    </svg>
  ),
  cv: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 13h6M9 17h4"/>
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>
    </svg>
  ),
};

// ─── Variation 1: Editorial centered ─────────────────────────
function VEditorial({ theme, openField, photoShape }) {
  const t = theme;
  return (
    <div style={{
      width: '100%', height: '100%',
      background: t.bg, color: t.fg,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '64px 48px',
      fontFamily: '"Inter", system-ui, sans-serif',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Top corner mark */}
      <div style={{
        position: 'absolute', top: 28, left: 36, right: 36,
        display: 'flex', justifyContent: 'space-between',
        fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
        letterSpacing: '0.18em', textTransform: 'uppercase', color: t.muted,
      }}>
        <span>Sina Rezaei · personal site</span>
        <span>2026</span>
      </div>

      <Portrait src={SITE_DATA.photo} shape={photoShape} size={150} accent={t.accent} muted={t.muted} />

      <div style={{
        marginTop: 24,
        fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
        letterSpacing: '0.22em', textTransform: 'uppercase', color: t.muted,
      }}>Applied AI, Embedded Systems</div>

      <h1 style={{
        margin: '14px 0 22px',
        fontFamily: '"Newsreader", serif',
        fontWeight: 400, fontSize: 64, lineHeight: 1.08, letterSpacing: '-0.025em',
        textAlign: 'center',
      }}>
        Sina <span style={{ fontStyle: 'italic', fontFamily: '"Instrument Serif", "Newsreader", serif', color: t.accent }}>Rezaei</span>.
      </h1>

      <p style={{
        margin: '0 0 36px', maxWidth: 440, textAlign: 'center',
        fontSize: 16, lineHeight: 1.55, color: t.fg, opacity: 0.78,
      }}>
        {SITE_DATA.bio}
      </p>

      {/* Field row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
        {SITE_DATA.fields.map(f => (
          <FieldPill key={f.id} field={f} onClick={() => openField(f.id)} theme={t} />
        ))}
      </div>

      {/* Footer */}
      <div style={{
        position: 'absolute', bottom: 26, left: 36, right: 36,
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
        letterSpacing: '0.16em', textTransform: 'uppercase', color: t.muted,
      }}>
        <span>Munich · 48.13°N 11.58°E</span>
      </div>
    </div>
  );
}

function FieldPill({ field, onClick, theme }) {
  const t = theme;
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 10,
        padding: '11px 18px',
        background: t.pillBg || '#fff',
        border: `1px solid ${t.border}`, borderRadius: 999,
        cursor: 'pointer',
        fontFamily: 'inherit', fontSize: 13.5, color: t.fg, fontWeight: 500,
        transition: 'transform .15s, box-shadow .15s, border-color .15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-1px)';
        e.currentTarget.style.boxShadow = '0 6px 18px rgba(20,16,12,0.08)';
        e.currentTarget.style.borderColor = t.accent;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.borderColor = t.border;
      }}
    >
      <span style={{ color: t.accent, display: 'flex' }}>{SOCIAL_ICON[field.id]}</span>
      <span>{field.label}</span>
      {field.external && (
        <span style={{
          fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
          color: t.muted, marginLeft: 2,
        }}>↗</span>
      )}
    </button>
  );
}

// ─── Variation 2: Sidebar portrait ───────────────────────────
function VSidebar({ theme, openField, photoShape }) {
  const t = theme;
  return (
    <div style={{
      width: '100%', height: '100%',
      background: t.bg, color: t.fg,
      display: 'grid', gridTemplateColumns: '5fr 7fr', gap: 0,
      fontFamily: '"Inter", system-ui, sans-serif',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Left */}
      <div style={{
        background: t.sidebarBg || 'rgba(0,0,0,0.025)',
        padding: '64px 56px',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        borderRight: `1px solid ${t.border}`,
      }}>
        <div style={{
          fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
          letterSpacing: '0.22em', textTransform: 'uppercase', color: t.muted,
        }}>
          Sina Rezaei<br/>
          <span style={{ color: t.accent }}>—</span> Personal site / 2026
        </div>
        <div>
          <Portrait src={SITE_DATA.photo} shape={photoShape} size={220} accent={t.accent} muted={t.muted} />
          <div style={{
            marginTop: 22,
            fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: t.muted,
          }}>Photographed · Oxford, 2024</div>
        </div>
        <div style={{ fontSize: 12, color: t.muted, lineHeight: 1.6 }}>
          <div>📍 Munich, Germany</div>
          <div>🎓 TUM · MSc Computer Science</div>
          <div>🛠 Available for collaborations</div>
        </div>
      </div>

      {/* Right */}
      <div style={{ padding: '64px 64px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{
          fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
          letterSpacing: '0.22em', textTransform: 'uppercase', color: t.muted,
          marginBottom: 14,
        }}>01 · Introduction</div>
        <h1 style={{
          margin: 0,
          fontFamily: '"Newsreader", serif', fontWeight: 400,
          fontSize: 72, lineHeight: 0.96, letterSpacing: '-0.03em',
        }}>
          Sina <br/>
          <span style={{ fontStyle: 'italic', fontFamily: '"Instrument Serif", serif', color: t.accent }}>Rezaei.</span>
        </h1>
        <p style={{
          margin: '24px 0 0', maxWidth: 480,
          fontSize: 17, lineHeight: 1.55, color: t.fg, opacity: 0.82,
        }}>
          {SITE_DATA.bio}
        </p>

        <div style={{ marginTop: 44 }}>
          <div style={{
            fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
            letterSpacing: '0.22em', textTransform: 'uppercase', color: t.muted,
            marginBottom: 14,
          }}>02 · Find me at</div>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {SITE_DATA.fields.map((f, i) => (
              <FieldRow key={f.id} field={f} idx={i} onClick={() => openField(f.id)} theme={t} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function FieldRow({ field, idx, onClick, theme }) {
  const t = theme;
  const [hover, setHover] = useState(false);
  return (
    <li>
      <button
        onClick={onClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          width: '100%', display: 'grid',
          gridTemplateColumns: '36px 1fr auto auto',
          alignItems: 'center', gap: 16,
          padding: '20px 4px',
          background: 'transparent', border: 'none',
          borderTop: `1px solid ${t.border}`,
          borderBottom: idx === SITE_DATA.fields.length - 1 ? `1px solid ${t.border}` : 'none',
          textAlign: 'left', cursor: 'pointer',
          color: hover ? t.accent : t.fg,
          fontFamily: 'inherit',
          transition: 'color .2s, padding-left .2s',
          paddingLeft: hover ? 12 : 4,
        }}
      >
        <span style={{
          fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
          color: t.muted, letterSpacing: '0.08em',
        }}>0{idx + 1}</span>
        <span style={{
          fontFamily: '"Newsreader", serif', fontSize: 30, fontWeight: 400,
          letterSpacing: '-0.01em',
          fontStyle: hover ? 'italic' : 'normal',
        }}>{field.label}</span>
        <span style={{ fontSize: 12, color: t.muted }}>{field.hint}</span>
        <span style={{
          fontSize: 18,
          transform: hover ? 'translateX(4px)' : 'translateX(0)',
          transition: 'transform .2s',
        }}>{field.external ? '↗' : '→'}</span>
      </button>
    </li>
  );
}

// ─── Variation 3: Index card / brutalist mono ────────────────
function VIndex({ theme, openField, photoShape }) {
  const t = theme;
  const dark = t.dark;
  const cardBg = dark ? '#1a1612' : '#fbf9f4';
  const stroke = dark ? 'rgba(255,255,255,0.18)' : 'rgba(26,22,18,0.18)';
  const ink = dark ? '#f5f1ea' : '#1a1612';

  return (
    <div style={{
      width: '100%', height: '100%',
      background: t.bg, color: ink,
      padding: 48,
      fontFamily: '"JetBrains Mono", monospace',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative',
    }}>
      <div style={{
        width: '100%', maxWidth: 880,
        background: cardBg,
        border: `1.5px solid ${stroke}`,
        position: 'relative',
      }}>
        {/* Header strip */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 22px',
          borderBottom: `1.5px solid ${stroke}`,
          fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
        }}>
          <span>FILE · S.REZAEI</span>
          <span>NO. 001 / 2026</span>
        </div>

        {/* Body */}
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 0 }}>
          <div style={{
            padding: 22, borderRight: `1.5px solid ${stroke}`,
            display: 'flex', flexDirection: 'column', gap: 16,
          }}>
            <Portrait src={SITE_DATA.photo} shape="square" size={176} accent={t.accent} muted={t.muted} sharp />
            <div style={{ fontSize: 10, lineHeight: 1.7, opacity: 0.7 }}>
              <div>NAME / SINA REZAEI</div>
              <div>ROLE / SOFTWARE ENGINEER</div>
              <div>BASE / MUNICH, DE</div>
              <div>YEAR / MMXXVI</div>
            </div>
          </div>

          <div style={{ padding: '28px 26px 22px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 10, letterSpacing: '0.22em', opacity: 0.6, marginBottom: 8 }}>SUBJECT</div>
            <h1 style={{
              margin: 0, fontFamily: '"Newsreader", serif', fontWeight: 500,
              fontSize: 44, lineHeight: 1.05, letterSpacing: '-0.02em',
            }}>Sina Rezaei</h1>
            <div style={{ fontSize: 11, letterSpacing: '0.18em', opacity: 0.7, marginTop: 6 }}>
              SOFTWARE · ML · PRODUCT
            </div>

            <div style={{
              marginTop: 18, padding: '14px 0',
              borderTop: `1.5px solid ${stroke}`, borderBottom: `1.5px solid ${stroke}`,
              fontSize: 13, lineHeight: 1.55, opacity: 0.85,
              fontFamily: '"Inter", sans-serif',
            }}>
              {SITE_DATA.bio}
            </div>

            <div style={{ marginTop: 18, fontSize: 10, letterSpacing: '0.22em', opacity: 0.6, marginBottom: 12 }}>INDEX</div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: 0,
              border: `1.5px solid ${stroke}`,
            }}>
              {SITE_DATA.fields.map((f, i) => (
                <IndexCell key={f.id} field={f} idx={i} onClick={() => openField(f.id)} theme={t} ink={ink} stroke={stroke} total={SITE_DATA.fields.length} />
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          padding: '12px 22px',
          borderTop: `1.5px solid ${stroke}`,
          fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase',
        }}>
          <span>SIGNED · S.R.</span>
          <span>◼ ◼ ◼ ◼ ◻</span>
          <span>UPDATED MAY 2026</span>
        </div>
      </div>
    </div>
  );
}

function IndexCell({ field, idx, onClick, theme, ink, stroke, total }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: '18px 14px',
        textAlign: 'left',
        background: hover ? theme.accent : 'transparent',
        color: hover ? '#fff' : ink,
        border: 'none',
        borderRight: idx % 5 < 4 && idx < total - 1 ? `1.5px solid ${stroke}` : 'none',
        cursor: 'pointer',
        fontFamily: 'inherit',
        transition: 'background .15s, color .15s',
        position: 'relative',
      }}
    >
      <div style={{
        fontSize: 9, letterSpacing: '0.18em', opacity: 0.7,
      }}>0{idx + 1}</div>
      <div style={{
        marginTop: 22,
        fontFamily: '"Newsreader", serif',
        fontSize: 22, fontWeight: 500, letterSpacing: '-0.01em',
      }}>{field.label}{field.external ? ' ↗' : ''}</div>
      <div style={{ marginTop: 6, fontSize: 10, opacity: hover ? 0.9 : 0.6, letterSpacing: '0.04em' }}>
        {field.hint}
      </div>
    </button>
  );
}

// ─── Portrait helper ────────────────────────────────────────
function Portrait({ src, shape, size, accent, muted, sharp }) {
  const radius =
    shape === 'circle' ? '50%' :
    shape === 'arch'   ? `${size/2}px ${size/2}px 0 0` :
    '4px';
  return (
    <div style={{
      position: 'relative', width: size, height: size,
      borderRadius: radius, overflow: 'hidden',
      boxShadow: sharp ? 'none' : '0 12px 30px rgba(20,16,12,0.18)',
      border: `1px solid ${muted}`,
      background: '#ddd',
      flex: 'none',
    }}>
      <img src={src} alt="Sina Rezaei"
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: '50% 30%',
          display: 'block',
        }}
      />
    </div>
  );
}

Object.assign(window, { VEditorial, VSidebar, VIndex });
