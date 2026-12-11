import { IsBoolean, IsNotEmpty, IsOptional, MaxLength } from "class-validator";

export class CreateMarcaDto {
    
    @IsNotEmpty()
    nombre: string;

    @IsOptional()
    @MaxLength(250, {message: 'La descripcion non puede pasar de 250 caracteres'})
    descripcion: string;

    @IsBoolean()
    status: boolean
}
