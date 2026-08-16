import { Controller, Get } from '@nestjs/common';
// Importa los decoradores @Controller (define la clase como controlador) y @Get (mapea peticiones HTTP GET).

import { AppService } from './app.service';
// Importa el servicio AppService para poder consumir su lógica de negocio.

@Controller()
// Decorador que registra la clase como un controlador HTTP. Al estar vacío, responde a la ruta raíz ('/').
export class AppController {
  // Define y exporta la clase del controlador principal.

  constructor(private readonly appService: AppService) {}
  // Inyecta el servicio AppService en el controlador mediante el constructor (Inyección de Dependencias de NestJS).

  @Get()
  // Mapea las peticiones HTTP de tipo GET entrantes a la ruta raíz ('/').
  getHello(): string {
    // Define el método handler que procesará la petición y retornará una cadena de texto.

    return this.appService.getHello();
    // Ejecuta el método getHello() de AppService y devuelve su resultado ('Hello World!') al cliente.
  }
}
