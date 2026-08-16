// Importamos PartialType para hacer opcionales todos los campos del CreateNoteDto
import { PartialType } from '@nestjs/mapped-types';
// Importamos el DTO base de creación
import { CreateNoteDto } from './create-note.dto';
// Importamos decorador de validación
import { IsBoolean, IsOptional } from 'class-validator';

// DTO para actualización de nota (hereda los campos del CreateNoteDto como opcionales)
export class UpdateNoteDto extends PartialType(CreateNoteDto) {
  @IsBoolean({ message: 'El estado isArchived debe ser un valor booleano' }) // Valida formato booleano
  @IsOptional() // Campo opcional
  isArchived?: boolean; // Permite actualizar el estado de archivado directamente si fuera necesario
}
