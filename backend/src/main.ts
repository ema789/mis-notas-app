import { NestFactory } from '@nestjs/core';
// Importa la clase NestFactory, encargada de instanciar y crear la aplicación de NestJS.

import { ValidationPipe } from '@nestjs/common';
// Importa el tubo de validación (Pipe) integrado de NestJS para procesar los DTOs.

import { AppModule } from './app.module';
// Importa el módulo raíz (AppModule) que contiene toda la configuración e imports de la app.

async function bootstrap() {
  // Define la función asíncrona principal que inicializará y arrancará el servidor.

  const app = await NestFactory.create(AppModule);
  // Crea la instancia de la aplicación llamando a NestFactory pasándole el AppModule.

  // Habilitar CORS para permitir llamadas desde el frontend
  app.enableCors();
  // Permite que clientes de otros dominios/puertos (como React, Angular o Vue en http://localhost:5173) hagan peticiones HTTP al backend.

  // Habilitar validaciones globales para los DTOs
  app.useGlobalPipes(
    // Aplica un middleware/pipe de validación a todas las rutas de la aplicación de forma automática.

    new ValidationPipe({
      // Crea una nueva instancia del pipe de validación con reglas estrictas:

      whitelist: true,
      // Remueve automáticamente cualquier propiedad enviada en el JSON que NO esté definida en el DTO.

      forbidNonWhitelisted: true,
      // Lanza un error HTTP 400 (Bad Request) si el cliente envía propiedades extra no permitidas en el DTO.

      transform: true,
      // Convierte automáticamente los datos de la petición (como números o fechas en strings) al tipo de dato declarado en el DTO.
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
  // Pone a escuchar al servidor HTTP en el puerto definido en las variables de entorno o, en su defecto, en el puerto 3000.
}
bootstrap();
// Ejecuta la función bootstrap para iniciar la aplicación.
