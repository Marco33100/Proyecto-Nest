import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe, HttpException, HttpStatus, HttpCode } from '@nestjs/common'; import { UsersService } from './user.service';
import { ApiBody, ApiOperation, ApiTags } from "@nestjs/swagger";
import { CreateUserDto } from './../dto/create-user-dto';
import { UpdateUserDto } from '../dto/update-user-dto';
import { UtilService } from 'src/common/services/util.service';


@ApiTags('user')
@Controller('api/user')
export class UserController {
  constructor(private readonly userService: UsersService,
    private readonly utilService: UtilService
  ) { }

  @Post()
  @ApiOperation({ summary: 'Crear usuario' })
  public async insertUser(@Body() user: CreateUserDto) {
    const encryptedPassword = await this.utilService.hashPassword(user.password);
    user.password = encryptedPassword;
    return await this.userService.insertUser(user);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los usuarios' })
  public async getUsers() {
    return this.userService.getUsers();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un usuario por su ID' })
  public async getUserById(@Param('id', ParseIntPipe) id: number) {
    try {
      return await this.userService.getUserById(id);
    } catch (error) {
      throw new HttpException("Usuario no encontrado", HttpStatus.NOT_FOUND);
    }
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un usuario' })
  public async updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() userUpdate: UpdateUserDto
  ) {
    try {
      return await this.userService.updateUser(id, userUpdate);
    } catch (error) {
      throw new HttpException("Error al actualizar el usuario. Verifica los datos o el ID.", HttpStatus.BAD_REQUEST);
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Eliminar un usuario' })
  public async deleteUser(@Param('id', ParseIntPipe) id: number): Promise<boolean> {
    try {
      await this.userService.deleteUser(id);
      return true;
    } catch (error) {
      throw new HttpException("Usuario no encontrado o ya fue eliminado", HttpStatus.NOT_FOUND);
    }
  }
}