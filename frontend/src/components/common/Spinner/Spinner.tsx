interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Spinner = ({ size = 'md', className = '' }: SpinnerProps) => {
  // Mapeo de tamaños
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-12 w-12 border-4',
  };

  return (
    <div
      role="status"
      aria-label="Cargando"
      className={`animate-spin rounded-full border-[var(--color-brand-border)] border-t-[var(--color-primary)] ${sizeClasses[size]} ${className}`}
    />
  );
};