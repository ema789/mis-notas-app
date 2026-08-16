// Importamos las interfaces asociadas
import type { User } from './user.interface';
import type { Category } from './category.interface';

// Interfaz que representa una nota
export interface Note {
  id: string; // Identificador único (UUID)
  title: string; // Título de la nota
  content: string; // Contenido o cuerpo
  isArchived: boolean; // Estado de archivado
  createdAt: string; // Fecha de creación
  updatedAt: string; // Fecha de actualización
  user?: User; // Usuario creador opcional
  categories?: Category[]; // Lista de categorías asociadas (Fase 2)
}