import { Module } from '@nestjs/common';
// Importa el decorador @Module necesario para definir un módulo en NestJS.

import { ConfigModule, ConfigService } from '@nestjs/config';
// Importa ConfigModule (gestiona variables .env) y ConfigService (permite leer los valores de esas variables).

import { TypeOrmModule } from '@nestjs/typeorm';
// Importa la integración del ORM (TypeORM) para conectarse a bases de datos en NestJS.

import { User } from './modules/users/entities/user.entity';
import { Note } from './modules/notes/entities/note.entity';
import { Category } from './modules/categories/entities/category.entity';
// Importan las entidades de TypeScript que representan las tablas 'users', 'notes' y 'categories' en PostgreSQL.

import { UsersModule } from './modules/users/users.module';
import { NotesModule } from './modules/notes/notes.module';
import { CategoriesModule } from './modules/categories/categories.module';
// Importan los módulos de negocio encargados de agrupar los controladores y servicios de cada entidad.

@Module({
  // Decorador de TypeScript que marca la clase AppModule como el módulo raíz de la aplicación.

  imports: [
    // Arreglo donde se registran otros módulos que la aplicación necesita para funcionar.

    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    // Inicializa el sistema de variables de entorno.
    // isGlobal: true evita tener que volver a importar ConfigModule en los demás módulos.
    // envFilePath: '.env' indica de qué archivo debe leer las credenciales.

    TypeOrmModule.forRootAsync({
      // Configura la conexión a PostgreSQL de forma asíncrona, esperando a que el archivo .env se cargue primero.

      imports: [ConfigModule],
      // Importa ConfigModule dentro de la fábrica para garantizar que el servicio de configuración esté disponible.

      inject: [ConfigService],
      // Inyecta el servicio ConfigService dentro de la función useFactory.

      useFactory: (configService: ConfigService) => ({
        // Función que genera el objeto de configuración de la base de datos de manera dinámica.

        type: 'postgres',
        // Define la base de datos objetivo como PostgreSQL.

        host: configService.get<string>('DB_HOST'),
        // Lee la variable DB_HOST del archivo .env (ej. localhost).

        port: configService.get<number>('DB_PORT'),
        // Lee la variable DB_PORT del archivo .env (ej. 5432).

        username: configService.get<string>('DB_USERNAME'),
        // Lee la variable DB_USERNAME del archivo .env (ej. postgres).

        password: configService.get<string>('DB_PASSWORD'),
        // Lee la variable DB_PASSWORD del archivo .env.

        database: configService.get<string>('DB_NAME'),
        // Lee la variable DB_NAME del archivo .env (ej. ensolvers_notes).

        entities: [User, Note, Category],
        // Registra las entidades mapeadas para que TypeORM las reconozca.

        synchronize: true,
        // Al estar en true, crea o actualiza las tablas automáticamente en la DB al detectar cambios en las entidades.
      }),
    }),

    UsersModule,
    NotesModule,
    CategoriesModule, // Módulo de la Fase 2 registrado
    // Registra los submódulos encargados de las rutas HTTP y la lógica de usuarios, notas y categorías.
  ],
})
export class AppModule {}
// Define y exporta la clase del módulo raíz que NestJS instanciará al arrancar el servidor.
