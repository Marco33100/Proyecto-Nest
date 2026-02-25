import { IsBoolean, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class UpdateTaskDto {
    @IsString({message: "Debe ser una cadena" })
    @MinLength(3, {message: "Debe tener al menos 3 caracteres" })
    @MaxLength(100)
    name: string;

    @IsString({message: "Debe ser una cadena" })
    @MinLength(3, {message: "Debe tener al menos 3 caracteres" })
    @MaxLength(250)
    @IsOptional()
    description: string;

    @IsOptional()
    @IsBoolean()
    priority: boolean;
}
