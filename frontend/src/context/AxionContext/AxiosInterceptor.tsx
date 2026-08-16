import { useEffect, type ReactNode } from 'react';
import { useLoading } from '../LoadingContext/useLoading';
import { setupAxiosInterceptors } from '@/config/api.config';

export const AxiosInterceptor = ({ children }: { children: ReactNode }) => {
  const { showLoading, hideLoading } = useLoading();

  useEffect(() => {
    // Vincula el inicio y fin de peticiones HTTP con el Loading global
    setupAxiosInterceptors(
      () => showLoading('Cargando datos...'),
      () => hideLoading()
    );
  }, [showLoading, hideLoading]);

  return <>{children}</>;
};