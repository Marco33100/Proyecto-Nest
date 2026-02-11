import { IsBoolean, IsNotEmpty, IsString, MaxLength, Min, MinLength } from "class-validator";

export class CreateTaskDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(100)
    name: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(10)
    @MaxLength(500)
    descripcion: string;

    @IsBoolean()
    @IsNotEmpty()
    priority: boolean;
}