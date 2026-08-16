import { useState, type ReactNode } from 'react';
import { LoadingContext } from './LoadingContext';
import { AnimatePresence, motion } from 'framer-motion';
import { Spinner } from '@/components/common/Spinner/Spinner';

export const LoadingProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Charging...');

  // Corregido el default a español y habilitado cambio de texto
  const showLoading = (text = 'Charging...') => {
    setLoadingText(text);
    setIsLoading(true);
  };

  const hideLoading = () => setIsLoading(false);

  return (
    <LoadingContext.Provider value={{ showLoading, hideLoading, isLoading }}>
      {children}

      {/* Overlay Global con animación ultrasuave */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-brand-bg)]/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex flex-col items-center gap-3 rounded-2xl bg-[var(--color-brand-card)] p-6 shadow-xl border border-[var(--color-brand-border)]"
            >
              <Spinner size="lg" />
              <p className="animate-pulse text-sm font-medium text-[var(--color-brand-text)]">
                {loadingText}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LoadingContext.Provider>
  );
};