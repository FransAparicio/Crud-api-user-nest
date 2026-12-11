import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty } from "class-validator";

export class CreateUsuarioDto {

    @ApiProperty({ description: 'Nombre del usuario', example: 'Juan Perez' })
    @IsNotEmpty({ message: 'El nombre no puede estar vacio' })
    nombre: string;

    @ApiProperty({ description: 'Correo electrónico del usuario', example: 'juan.perez@example.com' })
    @IsEmail({}, { message: 'El correo no tiene un formato válido' })
    correo: string;

    @ApiProperty({ description: 'Contraseña del usuario', example: 'password123' })
    @IsNotEmpty({ message: 'La contraseña o password no puede estar vacía' })
    password: string;

}