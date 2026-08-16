import { forwardRef, useId, type InputHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      className = '',
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <div className="flex w-full flex-col gap-1.5">
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[var(--color-brand-title)] transition-colors"
          >
            {label}
          </label>
        )}

        {/* Contenedor relativo para iconos e input */}
        <div className="relative flex items-center">
          {/* Icono Izquierdo */}
          {leftIcon && (
            <div className="pointer-events-none absolute left-3 flex items-center text-[var(--color-brand-text)]/70">
              {leftIcon}
            </div>
          )}

          {/* Campo de Texto */}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            className={`
              w-full rounded-lg border bg-[var(--color-brand-card)] px-3 py-2 text-sm text-[var(--color-brand-title)]
              placeholder:text-[var(--color-brand-text)]/50
              transition-all duration-200 outline-none
              disabled:cursor-not-allowed disabled:opacity-50
              
              ${leftIcon ? 'pl-10' : ''}
              ${rightIcon ? 'pr-10' : ''}
              
              ${
                error
                  ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                  : 'border-[var(--color-brand-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20'
              }
              
              ${className}
            `}
            {...props}
          />

          {/* Icono Derecho / Acción */}
          {rightIcon && (
            <div className="absolute right-3 flex items-center text-[var(--color-brand-text)]/70">
              {rightIcon}
            </div>
          )}
        </div>

        {/* Mensaje de Error o Helper Text */}
        {error ? (
          <p className="text-xs font-medium text-red-500">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-[var(--color-brand-text)]">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';