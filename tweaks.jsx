// tweaks.jsx — Tweaks panel with theme/accent/font/photo controls.

const THEME_PRESETS = {
  cream: {
    name: 'Cream',
    bg: '#f0eee9', fg: '#1a1612',
    muted: 'rgba(26,22,18,0.55)',
    border: 'rgba(26,22,18,0.10)',
    sidebarBg: 'rgba(0,0,0,0.025)',
    pillBg: '#fbf9f4',
    panelBg: '#fbf9f4', panelFg: '#1a1612',
    panelMuted: 'rgba(26,22,18,0.55)', panelBorder: 'rgba(26,22,18,0.10)',
    dark: false,
  },
  paper: {
    name: 'Paper',
    bg: '#fafaf7', fg: '#1d1d1b',
    muted: 'rgba(29,29,27,0.5)',
    border: 'rgba(29,29,27,0.12)',
    sidebarBg: 'rgba(0,0,0,0.02)',
    pillBg: '#ffffff',
    panelBg: '#ffffff', panelFg: '#1d1d1b',
    panelMuted: 'rgba(29,29,27,0.5)', panelBorder: 'rgba(29,29,27,0.10)',
    dark: false,
  },
  ink: {
    name: 'Ink',
    bg: '#171513', fg: '#f3eee5',
    muted: 'rgba(243,238,229,0.55)',
    border: 'rgba(243,238,229,0.14)',
    sidebarBg: 'rgba(255,255,255,0.03)',
    pillBg: '#221f1c',
    panelBg: '#1d1a17', panelFg: '#f3eee5',
    panelMuted: 'rgba(243,238,229,0.55)', panelBorder: 'rgba(243,238,229,0.14)',
    dark: true,
  },
};

const ACCENTS = {
  terracotta: '#b8533a',
  saffron:    '#c8821e',
  pomegranate:'#9b2a3a',
  persian:    '#1a5b8a',
  turquoise:  '#2a8a86',
  forest:     '#3e6b4d',
  plum:       '#7b3a6b',
};

function buildTheme(themeKey, accentKey) {
  const base = THEME_PRESETS[themeKey] || THEME_PRESETS.cream;
  return { ...base, accent: ACCENTS[accentKey] || ACCENTS.terracotta };
}

function SiteTweaksPanel({ tweaks, setTweak }) {
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Theme" />
      <TweakSelect
        label="Palette"
        value={tweaks.themeKey}
        onChange={(v) => setTweak('themeKey', v)}
        options={['cream', 'paper', 'ink']}
      />
      <TweakSelect
        label="Accent"
        value={tweaks.accentKey}
        onChange={(v) => setTweak('accentKey', v)}
        options={['terracotta', 'saffron', 'pomegranate', 'persian', 'turquoise', 'forest', 'plum']}
      />

      <TweakSection label="Portrait" />
      <TweakRadio
        label="Photo shape"
        value={tweaks.photoShape}
        onChange={(v) => setTweak('photoShape', v)}
        options={['circle', 'square', 'arch']}
      />

      <TweakSection label="Open style" />
      <TweakSelect
        label="When opening"
        value={tweaks.openStyle}
        onChange={(v) => setTweak('openStyle', v)}
        options={['side', 'modal', 'card', 'bottom-sheet', 'split', 'fullpage']}
      />

      <TweakSection label="Try it" />
      <div style={{ fontSize: 11, lineHeight: 1.5, opacity: 0.7, padding: '0 2px' }}>
        Click any field (LinkedIn, GitHub, Projects, CV, Email)
        to open its detail panel.
      </div>
    </TweaksPanel>
  );
}

Object.assign(window, { SiteTweaksPanel, buildTheme });
