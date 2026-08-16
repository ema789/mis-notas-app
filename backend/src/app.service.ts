import { Injectable } from '@nestjs/common';
// Importa el decorador @Injectable de NestJS, necesario para aplicar el patrón de Inyección de Dependencias.

@Injectable()
// Decorador que le indica a NestJS que esta clase es un "Provider" (Servicio) que puede ser inyectado en otras clases (como Controladores).
export class AppService {
  // Define y exporta la clase del servicio para que pueda ser utilizada dentro de AppModule y AppController.

  getHello(): string {
    // Define un método llamado getHello que no recibe parámetros y especifica que devolverá un texto (string).

    return 'Hello World!';
    // Retorna la cadena de texto 'Hello World!' a quien ejecute este método.
  }
}
