import {  useContext  } from 'react';
import { AuthContext } from './AuthContext';
import type { AuthContextType } from "@/interfaces/user.interface";


// Hook personalizado para consumir el contexto de forma limpia
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext); // Lee el contexto actual
  if (!context) {
    throw new Error('useAuth debe ser utilizado dentro de un AuthProvider'); // Valida uso dentro del proveedor
  }
  return context; // Retorna el valor del contexto
};