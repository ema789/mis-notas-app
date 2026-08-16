// Importamos decoradores HTTP de NestJS
import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Delete,
} from '@nestjs/common';
// Importamos el servicio de categorías
import { CategoriesService } from './categories.service';
// Importamos DTOs
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { AddCategoryToNoteDto } from './dto/add-category-to-note.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post() // HTTP POST a '/categories'
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoriesService.create(createCategoryDto);
  }

  @Get() // HTTP GET a '/categories'
  findAll() {
    return this.categoriesService.findAll();
  }

  @Patch(':id') // HTTP PATCH a '/categories/:id'
  update(
    @Param('id') id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    return this.categoriesService.update(id, updateCategoryDto);
  }

  @Delete(':id') // HTTP DELETE a '/categories/:id' 👈 ENDPOINT AGREGADO
  remove(@Param('id') id: string) {
    return this.categoriesService.remove(id);
  }

  @Post('note/:noteId') // HTTP POST a '/categories/note/:noteId'
  addCategoryToNote(
    @Param('noteId') noteId: string,
    @Body() addCategoryDto: AddCategoryToNoteDto,
  ) {
    return this.categoriesService.addCategoryToNote(
      noteId,
      addCategoryDto.categoryId,
    );
  }

  @Delete('note/:noteId/category/:categoryId') // HTTP DELETE a '/categories/note/:noteId/category/:categoryId'
  removeCategoryFromNote(
    @Param('noteId') noteId: string,
    @Param('categoryId') categoryId: string,
  ) {
    return this.categoriesService.removeCategoryFromNote(noteId, categoryId);
  }

  @Get('user/:userId/category/:categoryId') // HTTP GET a '/categories/user/:userId/category/:categoryId'
  findNotesByCategory(
    @Param('userId') userId: string,
    @Param('categoryId') categoryId: string,
  ) {
    return this.categoriesService.findNotesByCategory(userId, categoryId);
  }
}
