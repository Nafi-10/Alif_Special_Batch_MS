import React, { useEffect } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Info,
  Search,
  Upload,
  X,
} from 'lucide-react';
import { StatusTone, ToastItem } from '@/src/types/erp';

/* ── Button ─────────────────────────────────────────────────── */
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'secondary',
  size = 'md',
  leftIcon,
  rightIcon,
  loading,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const variants: Record<ButtonVariant, string> = {
    primary:
      'bg-[#7BD7CA] text-[#0A1216] hover:bg-[#93E3D8] active:bg-[#66C7B9] border border-[#7BD7CA] font-semibold',
    secondary:
      'bg-[#0C272A] text-[#F2F7F9] hover:bg-[#113337] active:bg-[#0A1F22] border border-[#218688]/45 hover:border-[#218688]',
    outline:
      'bg-transparent text-[#7BD7CA] hover:bg-[#7BD7CA]/10 active:bg-[#7BD7CA]/15 border border-[#218688]',
    ghost:
      'bg-transparent text-[#B6D0C7] hover:text-[#F2F7F9] hover:bg-[#0C272A] border border-transparent',
    danger:
      'bg-[#E36D73]/15 text-[#F29BA0] hover:bg-[#E36D73]/25 border border-[#E36D73]/40',
  };

  const sizes: Record<ButtonSize, string> = {
    sm: 'h-8 px-3 text-xs gap-1.5 rounded-md',
    md: 'h-9 px-3.5 text-[13px] gap-2 rounded-md',
    lg: 'h-10 px-5 text-sm gap-2 rounded-md',
  };

  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 font-medium transition-surface cursor-pointer disabled:opacity-45 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading ? (
        <span className="h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent animate-spin" />
      ) : (
        leftIcon
      )}
      {children}
      {rightIcon}
    </button>
  );
};

/* ── IconButton ─────────────────────────────────────────────── */
interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: 'sm' | 'md';
  variant?: 'ghost' | 'bordered';
}

export const IconButton: React.FC<IconButtonProps> = ({
  label,
  size = 'md',
  variant = 'ghost',
  children,
  className = '',
  ...props
}) => {
  const s = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const v =
    variant === 'bordered'
      ? 'border border-[#218688]/35 bg-[#0C272A] hover:border-[#218688] text-[#B6D0C7] hover:text-[#F2F7F9]'
      : 'text-[#B6D0C7] hover:text-[#F2F7F9] hover:bg-[#0C272A]';
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...props}
      className={`inline-flex items-center justify-center rounded-md shrink-0 transition-surface cursor-pointer disabled:opacity-40 disabled:pointer-events-none ${s} ${v} ${className}`}
    >
      {children}
    </button>
  );
};

/* ── Card (Single-elevation, hairline border, no nested shadows) ─ */
export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}> = ({ children, className = '', padding = 'md' }) => {
  const p = {
    none: '',
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6',
  }[padding];
  return (
    <div
      className={`bg-[#0C272A] border border-[#218688]/30 rounded-lg ${p} ${className}`}
    >
      {children}
    </div>
  );
};

/* ── StatCard (Clean enterprise KPI without clutter) ────────── */
export const StatCard: React.FC<{
  label: string;
  value: string;
  delta?: string;
  deltaTone?: 'positive' | 'negative' | 'neutral';
  hint?: string;
}> = ({ label, value, delta, deltaTone = 'neutral', hint }) => {
  const deltaColor =
    deltaTone === 'positive'
      ? 'text-[#35B88A]'
      : deltaTone === 'negative'
      ? 'text-[#E36D73]'
      : 'text-[#B6D0C7]';
  return (
    <div className="bg-[#0C272A] border border-[#218688]/30 rounded-lg p-3 sm:p-4 transition-surface hover:border-[#218688]/65 min-w-0">
      <div className="text-[11px] sm:text-xs text-[#B6D0C7] truncate">{label}</div>
      <div className="mt-1.5 sm:mt-2 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
        <div className="text-[17px] sm:text-[22px] font-semibold tracking-tight text-[#F2F7F9] tabular-nums leading-tight">
          {value}
        </div>
        {delta && (
          <span className={`text-[11px] sm:text-xs font-medium tabular-nums whitespace-nowrap ${deltaColor}`}>
            {delta}
          </span>
        )}
      </div>
      {hint && <div className="mt-1 sm:mt-1.5 text-[11px] text-[#7E9F97] truncate">{hint}</div>}
    </div>
  );
};

/* ── StatusLabel (Text + crisp icon, never neon pill soup) ──── */
export const StatusLabel: React.FC<{
  label: string;
  tone?: StatusTone;
  subtleBox?: boolean;
}> = ({ label, tone = 'neutral', subtleBox = false }) => {
  const styles: Record<StatusTone, { text: string; bg: string; border: string; icon: React.ReactNode }> = {
    success: {
      text: 'text-[#35B88A]',
      bg: 'bg-[#35B88A]/10',
      border: 'border-[#35B88A]/30',
      icon: <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />,
    },
    warning: {
      text: 'text-[#E7AD52]',
      bg: 'bg-[#E7AD52]/10',
      border: 'border-[#E7AD52]/30',
      icon: <Clock className="h-3.5 w-3.5 shrink-0" />,
    },
    error: {
      text: 'text-[#E36D73]',
      bg: 'bg-[#E36D73]/10',
      border: 'border-[#E36D73]/30',
      icon: <AlertCircle className="h-3.5 w-3.5 shrink-0" />,
    },
    info: {
      text: 'text-[#63A9E8]',
      bg: 'bg-[#63A9E8]/10',
      border: 'border-[#63A9E8]/30',
      icon: <Info className="h-3.5 w-3.5 shrink-0" />,
    },
    accent: {
      text: 'text-[#7BD7CA]',
      bg: 'bg-[#7BD7CA]/10',
      border: 'border-[#7BD7CA]/35',
      icon: <Info className="h-3.5 w-3.5 shrink-0" />,
    },
    neutral: {
      text: 'text-[#B6D0C7]',
      bg: 'bg-[#0A1F22]',
      border: 'border-[#218688]/30',
      icon: <Info className="h-3.5 w-3.5 shrink-0 opacity-70" />,
    },
  };

  const s = styles[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${s.text} ${
        subtleBox ? `${s.bg} border ${s.border} px-2 py-0.5 rounded` : ''
      }`}
    >
      {s.icon}
      <span>{label}</span>
    </span>
  );
};

/* ── Input, SearchInput, Select ─────────────────────────────── */
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  hint,
  className = '',
  id,
  ...props
}) => {
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-xs font-medium text-[#B6D0C7]">
          {label}
        </label>
      )}
      <input
        id={id}
        {...props}
        className={`w-full h-9 px-3 rounded-md text-[13px] bg-[#0A1216] text-[#F2F7F9] placeholder:text-[#6B8E86] border transition-surface focus:outline-none ${
          error
            ? 'border-[#E36D73] focus:border-[#E36D73]'
            : 'border-[#218688]/35 hover:border-[#218688]/65 focus:border-[#7BD7CA]'
        } disabled:opacity-50 ${className}`}
      />
      {error && <p className="text-[11px] text-[#E36D73]">{error}</p>}
      {!error && hint && <p className="text-[11px] text-[#7E9F97]">{hint}</p>}
    </div>
  );
};

export const SearchInput: React.FC<{
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}> = ({ value, onChange, placeholder = 'Search...', className = '' }) => (
  <div className={`relative ${className}`}>
    <Search className="h-3.5 w-3.5 text-[#7E9F97] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full h-9 pl-8.5 pr-8 rounded-md text-[13px] bg-[#0A1216] text-[#F2F7F9] placeholder:text-[#6B8E86] border border-[#218688]/35 hover:border-[#218688]/65 focus:border-[#7BD7CA] focus:outline-none transition-surface"
    />
    {value && (
      <button
        type="button"
        onClick={() => onChange('')}
        aria-label="Clear search"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7E9F97] hover:text-[#F2F7F9] cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    )}
  </div>
);

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
  error?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  error,
  className = '',
  id,
  ...props
}) => (
  <div className="space-y-1.5">
    {label && (
      <label htmlFor={id} className="block text-xs font-medium text-[#B6D0C7]">
        {label}
      </label>
    )}
    <select
      id={id}
      {...props}
      className={`h-9 px-3 pr-8 rounded-md text-[13px] bg-[#0A1216] text-[#F2F7F9] border transition-surface focus:outline-none cursor-pointer ${
        error ? 'border-[#E36D73]' : 'border-[#218688]/35 hover:border-[#218688]/65 focus:border-[#7BD7CA]'
      } disabled:opacity-50 ${className}`}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} className="bg-[#0A1216] text-[#F2F7F9]">
          {opt.label}
        </option>
      ))}
    </select>
    {error && <p className="text-[11px] text-[#E36D73]">{error}</p>}
  </div>
);

/* ── Checkbox, Radio, Switch ────────────────────────────────── */
export const Checkbox: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}> = ({ checked, onChange, label, disabled }) => (
  <label
    className={`inline-flex items-center gap-2 text-[13px] select-none ${
      disabled ? 'opacity-45 pointer-events-none' : 'cursor-pointer text-[#F2F7F9]'
    }`}
  >
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`h-4 w-4 rounded-[4px] border flex items-center justify-center transition-surface ${
        checked
          ? 'bg-[#7BD7CA] border-[#7BD7CA] text-[#0A1216]'
          : 'bg-[#0A1216] border-[#218688]/55 hover:border-[#7BD7CA]'
      }`}
    >
      {checked && <Check className="h-3 w-3 stroke-[3]" />}
    </button>
    {label && <span className="text-[#B6D0C7]">{label}</span>}
  </label>
);

export const Switch: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}> = ({ checked, onChange, label, disabled }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    disabled={disabled}
    onClick={() => onChange(!checked)}
    className={`inline-flex items-center gap-2.5 cursor-pointer disabled:opacity-45 disabled:pointer-events-none`}
  >
    <span
      className={`relative h-5 w-9 rounded-full border transition-surface ${
        checked ? 'bg-[#7BD7CA] border-[#7BD7CA]' : 'bg-[#0A1216] border-[#218688]/50'
      }`}
    >
      <span
        className={`absolute top-0.5 h-3.5 w-3.5 rounded-full transition-surface ${
          checked ? 'left-[18px] bg-[#0A1216]' : 'left-0.5 bg-[#B6D0C7]'
        }`}
      />
    </span>
    {label && <span className="text-[13px] text-[#B6D0C7]">{label}</span>}
  </button>
);

export const RadioOption: React.FC<{
  checked: boolean;
  onSelect: () => void;
  label: string;
  description?: string;
}> = ({ checked, onSelect, label, description }) => (
  <button
    type="button"
    onClick={onSelect}
    className="flex items-start gap-2.5 text-left cursor-pointer group"
  >
    <span
      className={`mt-0.5 h-4 w-4 rounded-full border flex items-center justify-center shrink-0 transition-surface ${
        checked ? 'border-[#7BD7CA]' : 'border-[#218688]/55 group-hover:border-[#7BD7CA]'
      }`}
    >
      {checked && <span className="h-2 w-2 rounded-full bg-[#7BD7CA]" />}
    </span>
    <div>
      <div className="text-[13px] text-[#F2F7F9] font-medium">{label}</div>
      {description && <div className="text-xs text-[#7E9F97]">{description}</div>}
    </div>
  </button>
);

/* ── Tabs (Underline & Segmented) ───────────────────────────── */
export const Tabs: React.FC<{
  items: { id: string; label: string; count?: number }[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: 'underline' | 'segmented';
  className?: string;
}> = ({ items, activeId, onChange, variant = 'underline', className = '' }) => {
  if (variant === 'segmented') {
    return (
      <div
        className={`inline-flex items-center gap-1 p-1 rounded-md bg-[#0A1216] border border-[#218688]/30 overflow-x-auto max-w-full ${className}`}
      >
        {items.map((tab) => {
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`h-7 px-3 rounded text-xs font-medium whitespace-nowrap shrink-0 transition-surface cursor-pointer ${
                active
                  ? 'bg-[#0C272A] text-[#7BD7CA] border border-[#218688]/50'
                  : 'text-[#B6D0C7] hover:text-[#F2F7F9] border border-transparent'
              }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className="ml-1.5 text-[11px] opacity-75 tabular-nums">{tab.count}</span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-6 border-b border-[#218688]/25 overflow-x-auto ${className}`}>
      {items.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`relative pb-2.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-surface cursor-pointer ${
              active ? 'text-[#7BD7CA]' : 'text-[#B6D0C7] hover:text-[#F2F7F9]'
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className="ml-1.5 text-xs text-[#7E9F97] tabular-nums">{tab.count}</span>
            )}
            {active && (
              <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#7BD7CA] rounded-t" />
            )}
          </button>
        );
      })}
    </div>
  );
};

/* ── Avatar (with resilient fallback) ───────────────────────── */
export const Avatar: React.FC<{
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}> = ({ name, src, size = 'md' }) => {
  const [imgErr, setImgErr] = React.useState(false);
  const sz = {
    sm: 'h-7 w-7 text-[11px]',
    md: 'h-8 w-8 text-xs',
    lg: 'h-10 w-10 text-sm',
    xl: 'h-14 w-14 text-base',
  }[size];
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  if (src && !imgErr) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgErr(true)}
        className={`${sz} rounded-md object-cover border border-[#218688]/40 shrink-0`}
      />
    );
  }
  return (
    <div
      className={`${sz} rounded-md bg-[#0F3135] border border-[#218688]/40 text-[#7BD7CA] font-semibold inline-flex items-center justify-center shrink-0`}
    >
      {initials}
    </div>
  );
};

/* ── Stepper ────────────────────────────────────────────────── */
export const Stepper: React.FC<{
  steps: string[];
  current: number;
  onSelect?: (index: number) => void;
}> = ({ steps, current, onSelect }) => (
  <div className="flex items-center gap-2 overflow-x-auto pb-1">
    {steps.map((label, idx) => {
      const done = idx < current;
      const active = idx === current;
      return (
        <React.Fragment key={label}>
          <button
            type="button"
            onClick={() => onSelect && onSelect(idx)}
            disabled={!onSelect}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default"
          >
            <span
              className={`h-6 w-6 rounded-md text-[11px] font-semibold inline-flex items-center justify-center tabular-nums border transition-surface ${
                done
                  ? 'bg-[#35B88A]/20 border-[#35B88A] text-[#35B88A]'
                  : active
                  ? 'bg-[#7BD7CA] border-[#7BD7CA] text-[#0A1216]'
                  : 'bg-[#0A1216] border-[#218688]/35 text-[#7E9F97]'
              }`}
            >
              {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
            </span>
            <span
              className={`text-xs font-medium ${
                active ? 'text-[#F2F7F9]' : done ? 'text-[#B6D0C7]' : 'text-[#7E9F97]'
              }`}
            >
              {label}
            </span>
          </button>
          {idx < steps.length - 1 && (
            <div className={`h-px w-6 shrink-0 ${done ? 'bg-[#35B88A]/60' : 'bg-[#218688]/25'}`} />
          )}
        </React.Fragment>
      );
    })}
  </div>
);

/* ── FileUpload Dropzone ────────────────────────────────────── */
export const FileUpload: React.FC<{
  title: string;
  subtitle: string;
  accept?: string;
  onFileSelected: (fileName: string) => void;
}> = ({ title, subtitle, accept, onFileSelected }) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
      }}
      className="border border-dashed border-[#218688]/55 hover:border-[#7BD7CA] bg-[#0A1216]/70 hover:bg-[#0A1216] rounded-lg p-6 text-center cursor-pointer transition-surface"
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFileSelected(f.name);
        }}
      />
      <Upload className="h-5 w-5 text-[#7BD7CA] mx-auto mb-2" />
      <div className="text-[13px] font-medium text-[#F2F7F9]">{title}</div>
      <div className="text-xs text-[#7E9F97] mt-1">{subtitle}</div>
    </div>
  );
};

/* ── Modal ──────────────────────────────────────────────────── */
export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  footer?: React.ReactNode;
}> = ({ open, onClose, title, description, size = 'md', children, footer }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  const maxW = {
    sm: 'max-w-md',
    md: 'max-w-xl',
    lg: 'max-w-3xl',
    xl: 'max-w-5xl',
  }[size];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040B0D]/80 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`w-full ${maxW} max-h-[90vh] flex flex-col bg-[#0C272A] border border-[#218688]/55 rounded-lg shadow-[0_24px_64px_-16px_rgba(2,8,10,0.85)] overflow-hidden`}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#218688]/25">
          <div>
            <h2 className="text-base font-semibold text-[#F2F7F9]">{title}</h2>
            {description && <p className="text-xs text-[#B6D0C7] mt-0.5">{description}</p>}
          </div>
          <IconButton label="Close dialog" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </IconButton>
        </div>
        <div className="p-5 overflow-y-auto flex-1">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-2.5 px-5 py-3.5 bg-[#0A1216]/60 border-t border-[#218688]/25">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

/* ── Drawer ─────────────────────────────────────────────────── */
export const Drawer: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  width?: 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  footer?: React.ReactNode;
}> = ({ open, onClose, title, subtitle, width = 'lg', children, footer }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  const w = {
    md: 'max-w-md',
    lg: 'max-w-xl',
    xl: 'max-w-2xl',
  }[width];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#040B0D]/75 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`w-full ${w} h-full flex flex-col bg-[#0C272A] border-l border-[#218688]/50 shadow-[0_24px_64px_-16px_rgba(2,8,10,0.9)]`}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#218688]/25 shrink-0">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-[#F2F7F9] truncate">{title}</h2>
            {subtitle && <p className="text-xs text-[#B6D0C7] mt-0.5 truncate">{subtitle}</p>}
          </div>
          <IconButton label="Close drawer" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </IconButton>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-2.5 px-6 py-3.5 bg-[#0A1216]/70 border-t border-[#218688]/25 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

/* ── ConfirmDialog ──────────────────────────────────────────── */
export const ConfirmDialog: React.FC<{
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  tone?: 'danger' | 'primary';
}> = ({ open, onClose, onConfirm, title, message, confirmLabel = 'Confirm', tone = 'primary' }) => (
  <Modal
    open={open}
    onClose={onClose}
    title={title}
    size="sm"
    footer={
      <>
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant={tone === 'danger' ? 'danger' : 'primary'}
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {confirmLabel}
        </Button>
      </>
    }
  >
    <p className="text-[13px] text-[#B6D0C7] leading-relaxed">{message}</p>
  </Modal>
);

/* ── EmptyState & Skeleton ──────────────────────────────────── */
export const EmptyState: React.FC<{
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}> = ({ title, description, icon, action }) => (
  <div className="py-12 px-4 text-center border border-dashed border-[#218688]/30 rounded-lg bg-[#0A1216]/40">
    {icon && (
      <div className="h-10 w-10 rounded-md bg-[#0C272A] border border-[#218688]/30 text-[#7BD7CA] mx-auto mb-3 flex items-center justify-center">
        {icon}
      </div>
    )}
    <h3 className="text-sm font-semibold text-[#F2F7F9]">{title}</h3>
    <p className="text-xs text-[#7E9F97] mt-1 max-w-sm mx-auto">{description}</p>
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const SkeletonLine: React.FC<{ className?: string }> = ({ className = 'h-4 w-full' }) => (
  <div className={`rounded skeleton-shimmer ${className}`} />
);

/* ── Tooltip ────────────────────────────────────────────────── */
export const Tooltip: React.FC<{ text: string; children: React.ReactNode }> = ({
  text,
  children,
}) => (
  <span className="relative group inline-flex">
    {children}
    <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2.5 py-1 rounded bg-[#0A1216] border border-[#218688]/50 text-[11px] text-[#F2F7F9] whitespace-nowrap z-50">
      {text}
    </span>
  </span>
);

/* ── PageHeader ─────────────────────────────────────────────── */
export const PageHeader: React.FC<{
  title: string;
  description?: string;
  actions?: React.ReactNode;
}> = ({ title, description, actions }) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5">
    <div>
      <h1 className="text-[26px] sm:text-[28px] font-semibold tracking-tight text-[#F2F7F9] leading-tight">
        {title}
      </h1>
      {description && (
        <p className="mt-1 text-[13px] text-[#B6D0C7] max-w-2xl">{description}</p>
      )}
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
  </div>
);

/* ── ToastContainer ─────────────────────────────────────────── */
export const ToastContainer: React.FC<{
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}> = ({ toasts, onDismiss }) => {
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((t) => {
        const accent =
          t.tone === 'success'
            ? 'border-[#35B88A]/60 text-[#35B88A]'
            : t.tone === 'warning'
            ? 'border-[#E7AD52]/60 text-[#E7AD52]'
            : t.tone === 'error'
            ? 'border-[#E36D73]/60 text-[#E36D73]'
            : 'border-[#7BD7CA]/60 text-[#7BD7CA]';
        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-lg bg-[#0A1216] border ${accent} shadow-[0_12px_32px_-8px_rgba(0,0,0,0.85)]`}
          >
            <div className="mt-0.5 shrink-0">
              {t.tone === 'success' ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : t.tone === 'error' ? (
                <AlertCircle className="h-4 w-4" />
              ) : (
                <Info className="h-4 w-4" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-[#F2F7F9]">{t.title}</div>
              {t.description && (
                <div className="text-xs text-[#B6D0C7] mt-0.5">{t.description}</div>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              className="text-[#7E9F97] hover:text-[#F2F7F9] cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
