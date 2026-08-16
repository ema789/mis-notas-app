import React, { useState, useEffect, type ReactNode } from "react";
import { usersService } from "@/services/usersService";
import type { User, CreateUserData } from "@/interfaces/user.interface";
import { AuthContext } from "./AuthContext";

// Proveedor del contexto que envolverá la aplicación
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null); // Usuario activo
  const [loading, setLoading] = useState<boolean>(true); // Carga inicial

  // Carga inicial del usuario guardado en localStorage
  useEffect(() => {
    const checkSavedSession = async () => {
      const savedUserId = localStorage.getItem('activeUserId'); // Busca ID guardado
      if (savedUserId) {
        try {
          const user = await usersService.getById(savedUserId); // Obtiene usuario de la API
          setCurrentUser(user); // Restablece la sesión
        } catch {
          localStorage.removeItem('activeUserId'); // Limpia si falla
        }
      }
      setLoading(false); // Finaliza carga
    };
    checkSavedSession();
  }, []);

  // Función para iniciar sesión por Email
  const login = async (email: string): Promise<boolean> => {
    const allUsers = await usersService.getAll(); // Consulta usuarios en la API
    const user = allUsers.find((u) => u.email.toLowerCase() === email.toLowerCase()); // Busca por email

    if (user) {
      setCurrentUser(user); // Guarda en estado
      localStorage.setItem('activeUserId', user.id); // Guarda ID en navegador
      return true; // Login exitoso
    }
    return false; // Usuario no encontrado
  };

  // Función para registrar nuevo usuario
  const register = async (userData: CreateUserData): Promise<User> => {
    const newUser = await usersService.create(userData); // Crea en backend
    setCurrentUser(newUser); // Inicia sesión automáticamente
    localStorage.setItem('activeUserId', newUser.id); // Guarda en navegador
    return newUser;
  };

  // Función para cerrar sesión
  const logout = () => {
    setCurrentUser(null); // Limpia estado
    localStorage.removeItem('activeUserId'); // Borra de localStorage
  };

  return (
    <AuthContext.Provider value={{ currentUser, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};