// Importamos el decorador Module de NestJS
import { Module } from '@nestjs/common';
// Importamos TypeOrmModule para vincular entidades al módulo
import { TypeOrmModule } from '@nestjs/typeorm';
// Importamos el servicio, controlador y entidad de User
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // Registra la entidad User en TypeORM dentro de este módulo
  controllers: [UsersController], // Registra el controlador del módulo
  providers: [UsersService], // Registra el servicio del módulo como proveedor
  exports: [UsersService, TypeOrmModule], // Exporta el servicio y la entidad para que otros módulos los usen
})
export class UsersModule {} // Clase del módulo de usuarios
