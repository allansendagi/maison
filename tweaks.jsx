/* SafeHaven Maison AI — Tweaks panel.
   Drives the body[data-mode], [data-density], [data-motif] variants. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "mode": "cream",
  "density": "default",
  "motif": "rule",
  "heroHeadline": "Artificial intelligence, fitted to the maison.",
  "accentTone": "antique"
}/*EDITMODE-END*/;

const { useEffect } = React;

function App() {
  const [tweaks, setTweak] = window.useTweaks(TWEAK_DEFAULTS);

  // apply
  useEffect(() => {
    document.body.setAttribute('data-mode', tweaks.mode);
    document.body.setAttribute('data-density', tweaks.density);
    document.body.setAttribute('data-motif', tweaks.motif);

    // Accent tones — adjust the gold token at runtime
    const tones = {
      antique: { gold: '#A07830', goldLt: '#C4A060', goldPale: '#F0E6CC' },
      champagne: { gold: '#B89968', goldLt: '#D6BC8C', goldPale: '#F4EBD8' },
      mahogany: { gold: '#7A3520', goldLt: '#A6553D', goldPale: '#EBD7CD' },
      midnight: { gold: '#3F4A6A', goldLt: '#6B7898', goldPale: '#D9DCE6' },
    };
    const t = tones[tweaks.accentTone] || tones.antique;
    document.documentElement.style.setProperty('--gold', t.gold);
    document.documentElement.style.setProperty('--gold-lt', t.goldLt);
    document.documentElement.style.setProperty('--gold-pale', t.goldPale);
    document.documentElement.style.setProperty('--fg-accent', t.gold);
    document.documentElement.style.setProperty('--fg-data', t.goldLt);

    // Hero headline live-edit
    const h1 = document.querySelector('.hero h1');
    if (h1 && tweaks.heroHeadline) {
      h1.innerHTML = tweaks.heroHeadline.replace(/\bmaison\b/i, '<em>maison</em>');
    }
  }, [tweaks]);

  const { TweaksPanel, TweakSection, TweakRadio, TweakSelect, TweakText } = window;

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Surface">
        <TweakRadio
          label="Mode"
          value={tweaks.mode}
          onChange={(v) => setTweak('mode', v)}
          options={[
            { value: 'cream', label: 'Cream' },
            { value: 'dark', label: 'Espresso' },
          ]}
        />
        <TweakRadio
          label="Density"
          value={tweaks.density}
          onChange={(v) => setTweak('density', v)}
          options={[
            { value: 'dense', label: 'Dense' },
            { value: 'default', label: 'Editorial' },
            { value: 'airy', label: 'Airy' },
          ]}
        />
      </TweakSection>

      <TweakSection label="Accent tone">
        <TweakSelect
          label="House gold"
          value={tweaks.accentTone}
          onChange={(v) => setTweak('accentTone', v)}
          options={[
            { value: 'antique', label: 'Antique gold (Al Darwish)' },
            { value: 'champagne', label: 'Champagne' },
            { value: 'mahogany', label: 'Mahogany' },
            { value: 'midnight', label: 'Midnight indigo' },
          ]}
        />
      </TweakSection>

      <TweakSection label="Hero">
        <TweakText
          label="Headline"
          value={tweaks.heroHeadline}
          onChange={(v) => setTweak('heroHeadline', v)}
          multiline
          rows={3}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

const root = ReactDOM.createRoot(document.getElementById('tweaks-root'));
root.render(<App />);
