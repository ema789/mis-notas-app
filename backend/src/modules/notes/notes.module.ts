// Importamos el decorador Module de NestJS
import { Module } from '@nestjs/common';
// Importamos TypeOrmModule para registrar las entidades asociadas
import { TypeOrmModule } from '@nestjs/typeorm';
// Importamos el servicio, controlador y las entidades Note y User
import { NotesService } from './notes.service';
import { NotesController } from './notes.controller';
import { Note } from './entities/note.entity';
import { User } from '../users/entities/user.entity';
import { Category } from '../categories/entities/category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Note, User, Category])],
  controllers: [NotesController], // Registra el controlador de notas
  providers: [NotesService], // Registra el servicio de notas
  exports: [NotesService], // Exporta el servicio por si otros módulos lo necesitan
})
export class NotesModule {} // Clase del módulo de notas
