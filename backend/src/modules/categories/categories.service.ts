// Importamos excepciones HTTP y decoradores de NestJS
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
// Importamos el decorador InjectRepository de TypeORM
import { InjectRepository } from '@nestjs/typeorm';
// Importamos Repository de TypeORM
import { Repository } from 'typeorm';
// Importamos las entidades Category y Note
import { Category } from './entities/category.entity';
import { Note } from '../notes/entities/note.entity';
// Importamos los DTOs de categorías
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,

    @InjectRepository(Note)
    private readonly noteRepository: Repository<Note>,
  ) {}

  // Crear una nueva categoría
  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const categoryName = createCategoryDto.name.trim();

    const existingCategory = await this.categoryRepository.findOne({
      where: { name: categoryName },
    });

    if (existingCategory) {
      throw new ConflictException(`La categoría '${categoryName}' ya existe`);
    }

    const category = this.categoryRepository.create({ name: categoryName });
    return await this.categoryRepository.save(category);
  }

  // Obtener todas las categorías existentes
  async findAll(): Promise<Category[]> {
    return await this.categoryRepository.find({
      order: { name: 'ASC' },
    });
  }

  // Actualizar nombre de una categoría
  async update(
    id: string,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category> {
    // Busca si la categoría existe
    const category = await this.categoryRepository.findOneBy({ id });
    if (!category) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }

    if (updateCategoryDto.name) {
      const categoryName = updateCategoryDto.name.trim();

      // Verifica si existe OTRA categoría con el mismo nombre
      const existingCategory = await this.categoryRepository.findOne({
        where: { name: categoryName },
      });

      if (existingCategory && existingCategory.id !== id) {
        throw new ConflictException(`La categoría '${categoryName}' ya existe`);
      }

      category.name = categoryName;
    }

    return await this.categoryRepository.save(category);
  }

  // Eliminar una categoría por ID
  async remove(id: string) {
    const category = await this.categoryRepository.findOneBy({ id });
    if (!category) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }
    await this.categoryRepository.remove(category);
    return { message: 'Categoría eliminada con éxito' };
  }

  // Añadir una categoría a una nota
  async addCategoryToNote(noteId: string, categoryId: string): Promise<Note> {
    const note = await this.noteRepository.findOne({
      where: { id: noteId },
      relations: { categories: true },
    });

    if (!note) {
      throw new NotFoundException(`Nota con ID ${noteId} no encontrada`);
    }

    const category = await this.categoryRepository.findOne({
      where: { id: categoryId },
    });

    if (!category) {
      throw new NotFoundException(
        `Categoría con ID ${categoryId} no encontrada`,
      );
    }

    const hasCategory = note.categories.some((cat) => cat.id === category.id);

    if (!hasCategory) {
      note.categories.push(category);
      await this.noteRepository.save(note);
    }

    return note;
  }

  // Eliminar una categoría de una nota
  async removeCategoryFromNote(
    noteId: string,
    categoryId: string,
  ): Promise<Note> {
    const note = await this.noteRepository.findOne({
      where: { id: noteId },
      relations: { categories: true },
    });

    if (!note) {
      throw new NotFoundException(`Nota con ID ${noteId} no encontrada`);
    }

    note.categories = note.categories.filter((cat) => cat.id !== categoryId);
    return await this.noteRepository.save(note);
  }

  // Filtrar notas por categoría y por usuario
  async findNotesByCategory(
    userId: string,
    categoryId: string,
  ): Promise<Note[]> {
    return await this.noteRepository.find({
      where: {
        user: { id: userId },
        categories: { id: categoryId },
      },
      relations: { categories: true },
      order: { createdAt: 'DESC' },
    });
  }
}
