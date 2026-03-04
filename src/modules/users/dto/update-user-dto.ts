import { IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class UpdateUserDto {
    @IsOptional()
    @IsString({ message: "El nombre debe ser una cadena de texto" })
    @MinLength(3, { message: "El nombre debe tener al menos 3 caracteres" })
    @MaxLength(150, { message: "El nombre no puede exceder los 150 caracteres" })
    name?: string;

    @IsOptional()
    @IsString({ message: "El apellido debe ser una cadena de texto" })
    @MinLength(3, { message: "El apellido debe tener al menos 3 caracteres" })
    @MaxLength(400, { message: "El apellido no puede exceder los 400 caracteres" })
    lastname?: string;

    @IsOptional()
    @IsString({ message: "El nombre de usuario debe ser una cadena de texto" })
    @MinLength(3, { message: "El nombre de usuario debe tener al menos 3 caracteres" })
    @MaxLength(150, { message: "El nombre de usuario no puede exceder los 150 caracteres" })
    username?: string;

    @IsOptional()
    @IsString({ message: "La contraseña debe ser una cadena de texto" })
    @MinLength(6, { message: "La contraseña debe tener al menos 6 caracteres por seguridad" })
    @MaxLength(100)
    password?: string;
}