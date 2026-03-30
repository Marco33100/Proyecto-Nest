import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe, HttpException, HttpStatus, HttpCode, Req } from '@nestjs/common'; import { UsersService } from './user.service';
import { ApiBody, ApiOperation, ApiTags } from "@nestjs/swagger";
import { CreateUserDto } from './../dto/create-user-dto';
import { UpdateUserDto } from '../dto/update-user-dto';
import { UtilService } from 'src/common/services/util.service';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { UseGuards } from '@nestjs/common';
import { User } from '@prisma/client';


@ApiTags('user')
@Controller('api/user')
export class UserController {
  constructor(private readonly userService: UsersService,
    private readonly utilService: UtilService
  ) { }

  @Post()
  @ApiOperation({ summary: 'Crear usuario' })
  public async insertUser(@Body() user: CreateUserDto): Promise<User | any> {
    const encryptedPassword = await this.utilService.hash(user.password);
    user.password = encryptedPassword;
    return await this.userService.insertUser(user);
  }

  @UseGuards(AuthGuard)
  @Get()
  @ApiOperation({ summary: 'Obtener todos los usuarios' })
  public async getUsers(@Req() request: any): Promise<User[]> {
    const { id } = request['user']
    console.log("Usuario: ", id);

    return await this.userService.getUsers(id);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  @ApiOperation({ summary: 'Obtener un usuario por su ID' })
  public async getUserById(@Param('id', ParseIntPipe) id: number): Promise<User | any> {
    try {
      return await this.userService.getUserById(id);
    } catch (error) {
      throw new HttpException("Usuario no encontrado", HttpStatus.NOT_FOUND);
    }
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un usuario' })
  public async updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() userUpdate: UpdateUserDto,
    @Req() request: any
  ): Promise<User | any> {
    const loggedUser = request['user'];
    if (id !== loggedUser.id) {
        throw new HttpException("No tienes permisos para modificar a otro usuario", HttpStatus.FORBIDDEN);
    }

    try {
      // Si se envía una nueva contraseña, hashearla antes de guardar
      if (userUpdate.password) {
        userUpdate.password = await this.utilService.hash(userUpdate.password);
      }
      return await this.userService.updateUser(id, userUpdate);
    } catch (error) {
      throw new HttpException("Error al actualizar el usuario. Verifica los datos o el ID.", HttpStatus.BAD_REQUEST);
    }
  }


  @UseGuards(AuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Eliminar un usuario' })
  public async deleteUser(@Param('id', ParseIntPipe) id: number, @Req() request: any): Promise<boolean> {
    const loggedUser = request['user'];
    if (id !== loggedUser.id) {
        throw new HttpException("No tienes permisos para eliminar a otro usuario", HttpStatus.FORBIDDEN);
    }

    try {
      await this.userService.deleteUser(id);
      return true;
    } catch (error) {
      throw new HttpException("Usuario no encontrado o ya fue eliminado", HttpStatus.NOT_FOUND);
    }
  }
}