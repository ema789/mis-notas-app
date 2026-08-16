import api from "@/config/api.config";
import type { User, CreateUserData } from "@/interfaces/user.interface";

export const usersService = {
  // Crear un nuevo usuario en el backend
  create: async (data: CreateUserData): Promise<User> => {
    const response = await api.post<User>("/users", data); // Petición POST a /users
    return response.data; // Retorna el usuario creado
  },

  // Obtener la lista completa de usuarios
  getAll: async (): Promise<User[]> => {
    const response = await api.get<User[]>("/users"); // Petición GET a /users
    return response.data; // Retorna los usuarios
  },

  // Obtener un usuario por su ID
  getById: async (id: string): Promise<User> => {
    const response = await api.get<User>(`/users/${id}`); // Petición GET a /users/:id
    return response.data; // Retorna el usuario encontrado
  },
};
