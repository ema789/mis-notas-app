// Importamos decoradores de validación
import { IsNotEmpty, IsUUID } from 'class-validator';

// DTO para asociar o desasociar una categoría a una nota
export class AddCategoryToNoteDto {
  @IsUUID('4', { message: 'El categoryId debe ser un UUID v4 válido' }) // Valida que el ID sea un UUID v4
  @IsNotEmpty({ message: 'El ID de la categoría es obligatorio' }) // Valida que no esté vacío
  categoryId!: string; // ID de la categoría a agregar/quitar
}
