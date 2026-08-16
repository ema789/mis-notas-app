// Importamos decoradores HTTP de NestJS
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
// Importamos el servicio de usuarios
import { UsersService } from './users.service';
// Importamos el DTO de creación de usuario
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users') // Define el prefijo de la ruta '/users' para todos los endpoints
export class UsersController {
  constructor(private readonly usersService: UsersService) {} // Inyecta el servicio UsersService

  @Post() // Maneja peticiones HTTP POST a '/users'
  create(@Body() createUserDto: CreateUserDto) {
    // Extrae y valida el cuerpo de la petición (body)
    return this.usersService.create(createUserDto); // Llama al servicio para crear el usuario
  }

  @Get() // Maneja peticiones HTTP GET a '/users'
  findAll() {
    // Método para obtener el listado
    return this.usersService.findAll(); // Llama al servicio para retornar todos los usuarios
  }

  @Get(':id') // Maneja peticiones HTTP GET a '/users/:id'
  findOne(@Param('id') id: string) {
    // Extrae el parámetro de ruta 'id'
    return this.usersService.findOne(id); // Llama al servicio para obtener un usuario por ID
  }
}
