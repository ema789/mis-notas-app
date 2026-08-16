import type { FC, ReactNode } from 'react';
import { useAuth } from '@/context/AuthContext/useAuth';
import { AuthContainer } from '@/components/Auth/AuthContainer';

export const ProtectedRoute: FC<{ children: ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();

  // Si no existe un usuario activo, se bloquea el acceso y se muestra la pantalla de Login/Registro
  if (!currentUser) {
    return <AuthContainer />;
  }

  return <>{children}</>;
};