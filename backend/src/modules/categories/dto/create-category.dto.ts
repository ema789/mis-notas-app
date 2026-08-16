// Importamos decoradores de validación de class-validator
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

// DTO para la creación de categorías
export class CreateCategoryDto {
  @IsString({
    message: 'El nombre de la categoría debe ser una cadena de texto',
  }) // Valida que el nombre sea texto
  @IsNotEmpty({ message: 'El nombre de la categoría es obligatorio' }) // Valida que no esté vacío
  @MaxLength(50, { message: 'El nombre no puede superar los 50 caracteres' }) // Limita el largo del nombre
  name!: string; // Nombre de la categoría
}
