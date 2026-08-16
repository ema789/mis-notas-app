// Importamos las excepciones HTTP y decoradores de NestJS
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
// Importamos el decorador InjectRepository de TypeORM
import { InjectRepository } from '@nestjs/typeorm';
// Importamos Repository de TypeORM para interactuar con la base de datos
import { Repository } from 'typeorm';
// Importamos la librería bcrypt para el hasheo de contraseñas
import bcrypt from 'bcrypt';
// Importamos la entidad User
import { User } from './entities/user.entity';
// Importamos el DTO de creación de usuario
import { CreateUserDto } from './dto/create-user.dto';

@Injectable() // Marca la clase como un proveedor inyectable en NestJS
export class UsersService {
  constructor(
    @InjectRepository(User) // Inyecta el repositorio de TypeORM de la entidad User
    private readonly userRepository: Repository<User>, // Asigna la instancia a la propiedad userRepository
  ) {} // Constructor primario de la clase

  // Método para crear un nuevo usuario en la base de datos
  async create(createUserDto: CreateUserDto): Promise<User> {
    // Buscamos si ya existe un usuario registrado con el mismo email
    const existingUser = await this.userRepository.findOne({
      where: { email: createUserDto.email },
    });

    // Si el usuario ya existe, lanzamos una excepción HTTP 409 (Conflicto)
    if (existingUser) {
      throw new ConflictException('El correo electrónico ya está registrado'); // Lanza error
    }

    // Generamos un salt de 10 rondas para el encriptado
    const salt = await bcrypt.genSalt(10);
    // Hasheamos la contraseña ingresada con el salt generado
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);

    // Creamos la nueva instancia de User combinando los datos recibidos y la clave encriptada
    const newUser = this.userRepository.create({
      ...createUserDto, // Esparcimos los campos name, lastName, phone, email
      password: hashedPassword, // Asignamos la contraseña encriptada
    });

    // Guardamos la entidad en la base de datos y retornamos el resultado
    return await this.userRepository.save(newUser);
  }

  // Método para obtener todos los usuarios
  async findAll(): Promise<User[]> {
    // Retorna la lista completa de usuarios desde la base de datos
    return await this.userRepository.find();
  }

  // Método para buscar un usuario por su ID
  async findOne(id: string): Promise<User> {
    // Busca el usuario por su llave primaria (UUID)
    const user = await this.userRepository.findOne({ where: { id } });

    // Si no encuentra el usuario, lanza una excepción HTTP 404 (No Encontrado)
    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`); // Lanza error
    }

    // Retorna el usuario encontrado
    return user;
  }
}
