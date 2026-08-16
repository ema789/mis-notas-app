// Importamos decoradores de validación de class-validator
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateNoteDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  content!: string;

  @IsUUID('4', { message: 'El userId debe ser un UUID v4 válido' })
  @IsNotEmpty({ message: 'El ID de usuario es obligatorio' })
  userId!: string;

  // Recibe un arreglo de UUIDs para soportar la relación N:M (Muchos a Muchos)
  @IsOptional()
  @IsArray()
  @IsUUID('4', {
    each: true,
    message: 'Cada categoría debe ser un UUID válido',
  })
  categoryIds?: string[];
}
