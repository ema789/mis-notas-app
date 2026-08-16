// Importamos el decorador Module de NestJS
import { Module } from '@nestjs/common';
// Importamos TypeOrmModule para registrar las entidades asociadas
import { TypeOrmModule } from '@nestjs/typeorm';
// Importamos servicio, controlador y las entidades Category y Note
import { CategoriesService } from './categories.service';
import { CategoriesController } from './categories.controller';
import { Category } from './entities/category.entity';
import { Note } from '../notes/entities/note.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Category, Note])], // Registra los repositorios de Category y Note
  controllers: [CategoriesController], // Registra el controlador de categorías
  providers: [CategoriesService], // Registra el servicio de categorías
  exports: [CategoriesService], // Exporta el servicio si se requiere en otros módulos
})
export class CategoriesModule {} // Clase del módulo de categorías
