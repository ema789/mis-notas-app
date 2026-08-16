import  { createContext } from 'react';
import type { AuthContextType } from "@/interfaces/user.interface";

// Creamos el contexto con valor inicial indefinido
export const AuthContext = createContext<AuthContextType | undefined>(undefined);