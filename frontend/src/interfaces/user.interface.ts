//Interfaz que representa a un usuario
export interface User {
    id:string,
    name:string,
    lastName:string,
    phone?:string,
    email:string,
    createdAt:string,
    updatedAt:string,
}

// Definimos el tipo de datos requeridos para registrar un usuario
export interface CreateUserData {
  name: string; // Nombre
  lastName: string; // Apellido
  phone?: string; // Teléfono opcional
  email: string; // Email
  password: string; // Contraseña
}

// Definimos la estructura del estado global de autenticación
export interface AuthContextType {
currentUser: User | null; // Usuario logueado
  loading: boolean; // Estado de carga inicial
  login: (email: string) => Promise<boolean>; // Función de inicio de sesión
  register: (userData: CreateUserData) => Promise<User>; // Función de registro
  logout: () => void; // Función para cerrar sesión
}