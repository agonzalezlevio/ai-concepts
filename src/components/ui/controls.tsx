import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

interface ButtonProps {
  icon?: LucideIcon;
  tone?: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}

export function Button({ icon: Icon, tone = '', disabled, onClick, children }: ButtonProps) {
  return (
    <button type="button" className={`btn ${tone}`} disabled={disabled} onClick={onClick}>
      {Icon && <Icon />}
      {children}
    </button>
  );
}

interface SegmentedProps<T extends string | number> {
  options: [T, string][];
  value: T;
  onChange: (value: T) => void;
  /** Stacks the options when the demo is narrow. */
  long?: boolean;
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  long,
}: SegmentedProps<T>) {
  return (
    <div className={`segmented ${long ? 'long' : ''}`}>
      {options.map(([option, label]) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

interface ToggleProps {
  icon?: LucideIcon;
  on: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export function Toggle({ icon: Icon, on, onToggle, children }: ToggleProps) {
  return (
    <button type="button" className="toggle" aria-pressed={on} onClick={onToggle}>
      <i />
      <span>
        {Icon && <Icon />}
        {children}
      </span>
    </button>
  );
}

interface SliderProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
}

export function Slider({ label, min, max, step = 1, value, onChange }: SliderProps) {
  const { lang } = useLanguage();
  const fill = `${((value - min) / (max - min)) * 100}%`;
  return (
    <label className="slider">
      <span>{label}</span>
      <output>{value.toLocaleString(lang, { minimumFractionDigits: step < 1 ? 1 : 0 })}</output>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--fill': fill }}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}
