import { createContext } from 'react';

interface LoadingContextType {
  showLoading: (text?: string) => void;
  hideLoading: () => void;
  isLoading: boolean;
}

export const LoadingContext = createContext<LoadingContextType | undefined>(undefined);


// Hook personalizado para usar el Loading en cualquier lado
