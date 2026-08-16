import { Test, TestingModule } from '@nestjs/testing';
// Importa las herramientas de prueba de NestJS para crear un entorno de pruebas aislado (Mock).

import { AppController } from './app.controller';
import { AppService } from './app.service';
// Importa el controlador y el servicio que van a ser evaluados en el test.

describe('AppController', () => {
  // Agrupa y define un bloque de pruebas asociadas a la clase AppController.

  let appController: AppController;
  // Declara la variable que almacenará la instancia del controlador antes de cada prueba.

  beforeEach(async () => {
    // Función que se ejecuta automáticamente ANTES de correr cada prueba (it) dentro de este bloque.

    const app: TestingModule = await Test.createTestingModule({
      // Crea un módulo de pruebas de NestJS en memoria que simula el entorno de la aplicación real.

      controllers: [AppController],
      providers: [AppService],
      // Registra únicamente el controlador y el servicio requeridos para esta prueba específica.
    }).compile();
    // Compila el módulo simulado y resuelve sus dependencias internamente.

    appController = app.get<AppController>(AppController);
    // Obtiene la instancia ya compilada de AppController desde el contenedor de pruebas.
  });

  describe('root', () => {
    // Agrupa las pruebas relacionadas con la ruta raíz ('/').

    it('should return "Hello World!"', () => {
      // Define un caso de prueba individual y describe qué comportamiento se espera que cumpla.

      expect(appController.getHello()).toBe('Hello World!');
      // Ejecuta el método getHello() del controlador y afirma (expect) que el resultado sea exactamente 'Hello World!'.
    });
  });
});
