import { useId } from 'react';

const options = {
  theme: { auto: 'Match device', light: 'Light', dark: 'Dark' },
  accent: { blue: 'Blue', red: 'Red', green: 'Green', orange: 'Orange', purple: 'Purple' },
  wallpaper: { river: 'River', plaid: 'Plaid', sunset: 'Sunset', forest: 'Forest' },
};

export function Choice({ name, title, value, onChange }) {
  const group = useId();
  return (
    <fieldset className={`choice choice-${name}`}>
      <legend>{title}</legend>
      {Object.entries(options[name]).map(([id, label]) => (
        <label key={id}>
          <input type="radio" name={group} checked={value === id} onChange={() => onChange(id)} />
          <span className={`swatch ${name}-${id}`} />
          {label}
        </label>
      ))}
    </fieldset>
  );
}

export default function Settings({ appearance }) {
  return (
    <div className="page">
      <Choice name="theme" title="Appearance" value={appearance.theme} onChange={appearance.setTheme} />
      <Choice name="accent" title="Accent colour" value={appearance.accent} onChange={appearance.setAccent} />
      <Choice name="wallpaper" title="Wallpaper" value={appearance.wallpaper} onChange={appearance.setWallpaper} />
    </div>
  );
}
