// Importamos decoradores HTTP de NestJS
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
// Importamos el servicio de notas
import { NotesService } from './notes.service';
// Importamos los DTOs
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Controller('notes') // Prefijo de ruta base '/notes'
export class NotesController {
  constructor(private readonly notesService: NotesService) {} // Inyecta el servicio NotesService

  @Post()
  create(@Body() createNoteDto: CreateNoteDto) {
    return this.notesService.create(createNoteDto);
  }
  @Get('user/:userId/active') // HTTP GET a '/notes/user/:userId/active' (Listar notas activas)
  findActiveByUser(@Param('userId') userId: string) {
    // Extrae el ID del usuario
    return this.notesService.findActiveByUser(userId); // Retorna las notas no archivadas del usuario
  }

  @Get('user/:userId/archived') // HTTP GET a '/notes/user/:userId/archived' (Listar notas archivadas)
  findArchivedByUser(@Param('userId') userId: string) {
    // Extrae el ID del usuario
    return this.notesService.findArchivedByUser(userId); // Retorna las notas archivadas del usuario
  }

  @Get(':id') // HTTP GET a '/notes/:id' (Obtener una nota por ID)
  findOne(@Param('id') id: string) {
    // Extrae el parámetro de ruta ID
    return this.notesService.findOne(id); // Llama al servicio para obtener la nota
  }

  @Patch(':id') // HTTP PATCH a '/notes/:id' (Editar nota)
  update(@Param('id') id: string, @Body() updateNoteDto: UpdateNoteDto) {
    // Extrae el ID y el body
    return this.notesService.update(id, updateNoteDto); // Llama al servicio de actualización
  }

  @Patch(':id/archive') // HTTP PATCH a '/notes/:id/archive' (Archivar / Desarchivar)
  toggleArchive(@Param('id') id: string) {
    // Extrae el ID de la nota
    return this.notesService.toggleArchive(id); // Alterna el estado de isArchived
  }

  @Delete(':id') // HTTP DELETE a '/notes/:id' (Eliminar nota)
  remove(@Param('id') id: string) {
    // Extrae el ID de la nota
    return this.notesService.remove(id); // Llama al servicio para eliminar
  }
}
