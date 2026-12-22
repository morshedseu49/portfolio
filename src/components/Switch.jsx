export default function Switch({ label, on, onChange }) {
  return <button type="button" role="switch" className="switch" aria-label={label} aria-checked={on} onClick={() => onChange(!on)}><span /></button>;
}
