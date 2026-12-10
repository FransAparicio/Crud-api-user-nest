import { PartialType } from '@nestjs/swagger';
import { CreateCategoriaDto } from './create-categoria.dto.js';

// Todos los campos pasan a ser opcionales, con las mismas reglas de validación
export class UpdateCategoriaDto extends PartialType(CreateCategoriaDto) {}
