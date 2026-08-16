// Importamos las excepciones HTTP y decoradores de NestJS
import { Injectable, NotFoundException } from '@nestjs/common';
// Importamos el decorador InjectRepository de TypeORM
import { InjectRepository } from '@nestjs/typeorm';

// Importamos Repository de TypeORM
import { Repository, In } from 'typeorm';
// Importamos las entidades Note y User
import { Note } from './entities/note.entity';
import { User } from '../users/entities/user.entity';
import { Category } from '../categories/entities/category.entity';
// Importamos los DTOs de creación y actualización
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable() // Marca la clase como inyectable en NestJS
export class NotesService {
  constructor(
    @InjectRepository(Note) // Inyecta el repositorio de la entidad Note
    private readonly noteRepository: Repository<Note>, // Asigna la instancia a noteRepository

    @InjectRepository(User) // Inyecta el repositorio de la entidad User
    private readonly userRepository: Repository<User>, // Asigna la instancia a userRepository

    @InjectRepository(Category) // 👈 Inyectamos el repositorio de Category
    private readonly categoryRepository: Repository<Category>,
  ) {} // Constructor de la clase

  // Crear una nueva nota
  async create(createNoteDto: CreateNoteDto): Promise<Note> {
    const { userId, title, content, categoryIds } = createNoteDto;

    // Busca el usuario
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${userId} no encontrado`);
    }

    // Busca las categorías si se envió el arreglo categoryIds
    let categories: Category[] = [];
    if (categoryIds && categoryIds.length > 0) {
      categories = await this.categoryRepository.findBy({
        id: In(categoryIds),
      });
    }

    // Crea e instancia la nota relacionando usuario y categorías
    const note = this.noteRepository.create({
      title,
      content,
      user,
      categories, // TypeORM se encarga de llenar la tabla 'note_categories'
    });

    return await this.noteRepository.save(note);
  }

  // Editar la nota soportando actualización de categorías
  async update(id: string, updateNoteDto: UpdateNoteDto): Promise<Note> {
    const { categoryIds, ...restData } = updateNoteDto;

    // Busca la nota existente
    const note = await this.findOne(id);

    // Si envían un nuevo arreglo de categoryIds, busca y reasigna las categorías
    if (categoryIds) {
      note.categories = await this.categoryRepository.findBy({
        id: In(categoryIds),
      });
    }

    // Copia el resto de las propiedades actualizadas (title, content, isArchived)
    Object.assign(note, restData);

    return await this.noteRepository.save(note);
  }

  // Obtener notas activas (no archivadas) de un usuario específico
  async findActiveByUser(userId: string): Promise<Note[]> {
    // Retorna las notas cuyo usuario coincide con el ID recibido y no están archivadas
    return await this.noteRepository.find({
      where: { user: { id: userId }, isArchived: false }, // Filtra activas por usuario
      relations: { categories: true },
      order: { createdAt: 'DESC' }, // Ordena por fecha de creación descendente
    });
  }

  // Obtener notas archivadas de un usuario específico
  async findArchivedByUser(userId: string): Promise<Note[]> {
    // Retorna las notas cuyo usuario coincide con el ID recibido y están archivadas
    return await this.noteRepository.find({
      where: { user: { id: userId }, isArchived: true }, // Filtra archivadas por usuario
      relations: { categories: true },
      order: { createdAt: 'DESC' }, // Ordena por fecha de creación descendente
    });
  }

  // Buscar una nota por su ID
  async findOne(id: string): Promise<Note> {
    // Busca la nota por su ID cargando las relaciones asociadas
    const note = await this.noteRepository.findOne({
      where: { id }, // Condición por ID
      relations: { categories: true }, // Formato corregido para TypeORM
    });

    // Si la nota no existe, lanza excepción 404
    if (!note) {
      throw new NotFoundException(`Nota con ID ${id} no encontrada`); // Lanza error
    }

    // Retorna la nota encontrada
    return note;
  }

  // Cambiar el estado de archivado (archivar / desarchivar)
  async toggleArchive(id: string): Promise<Note> {
    // Busca la nota por ID
    const note = await this.findOne(id);

    // Invierte el valor actual de isArchived (true -> false, false -> true)
    note.isArchived = !note.isArchived;

    // Guarda los cambios en la BD y retorna la nota actualizada
    return await this.noteRepository.save(note);
  }

  // Eliminar una nota
  async remove(id: string): Promise<{ message: string }> {
    // Verifica que la nota exista antes de intentar eliminarla
    const note = await this.findOne(id);

    // Elimina la nota de la base de datos
    await this.noteRepository.remove(note);

    // Retorna un mensaje de confirmación
    return { message: `Nota con ID ${id} eliminada correctamente` };
  }
}
