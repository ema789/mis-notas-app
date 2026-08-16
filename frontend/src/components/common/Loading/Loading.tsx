import { Spinner } from '@/components/common/Spinner/Spinner';

interface LoadingProps {
  text?: string;
  fullPage?: boolean;
}

export const Loading = ({ text = 'Loading content...', fullPage = false }: LoadingProps) => {
  const containerHeight = fullPage ? 'min-h-screen' : 'min-h-[60vh]';

  return (
    <div className={`flex w-full flex-col items-center justify-center gap-3 p-4 ${containerHeight}`}>
      <Spinner size="lg" />
      {text && (
        <p className="animate-pulse text-sm font-medium text-[var(--color-brand-text)]">
          {text}
        </p>
      )}
    </div>
  );
};