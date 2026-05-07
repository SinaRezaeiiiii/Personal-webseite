// app.jsx — main entry. Renders the Editorial layout fullscreen.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "themeKey": "cream",
  "accentKey": "persian",
  "photoShape": "circle",
  "openStyle": "side"
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [openId, setOpenId] = React.useState(null);

  const theme = buildTheme(tweaks.themeKey, tweaks.accentKey);

  const openField = (id) => {
    const baseId = id.startsWith('project:') ? 'projects' : id;
    const field = SITE_DATA.fields.find(f => f.id === baseId);
    if (field?.external) {
      window.open(SITE_DATA.links[baseId], '_blank', 'noopener');
      return;
    }
    setOpenId(id);
  };

  React.useEffect(() => { window.__openField = setOpenId; }, []);

  return (
    <React.Fragment>
      <div style={{
        position: 'fixed', inset: 0,
        background: theme.bg,
      }}>
        <VEditorial theme={theme} openField={openField} photoShape={tweaks.photoShape} />
      </div>

      <Panel
        open={openId !== null}
        fieldId={openId}
        onClose={() => setOpenId(null)}
        theme={theme}
        openStyle={tweaks.openStyle}
      />

      <SiteTweaksPanel tweaks={tweaks} setTweak={setTweak} />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
