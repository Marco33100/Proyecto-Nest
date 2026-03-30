import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiOperation } from '@nestjs/swagger';
import { AuthDto } from '../dto/AuthDto';
import { UtilService } from 'src/common/services/util.service';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { AppException } from 'src/common/exceptions/app.exception';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authSvc: AuthService,
    private readonly utilSvc: UtilService
  ) { }

  private async generateNewTokens(user: any) {
    const { password, ...payload } = user;

    const refresh = await this.utilSvc.generateJWT(payload, '7d');
    const hashRT = await this.utilSvc.hash(refresh);
    await this.authSvc.updateHash(payload.id, hashRT);

    payload.hash = hashRT;
    const jwt = await this.utilSvc.generateJWT(payload, '1h');

    return { access_token: jwt, refresh_token: hashRT };
  }

  //POST /register/ 201
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verifica las credenciales y genera un AWT' })
  public async logIn(@Body() auth: AuthDto): Promise<any> {
    const { username, password } = auth;

    // TODO: Verificar usuario y contraseña
    const user = await this.authSvc.getUserByUsername(username);
    if (!user) {
      throw new UnauthorizedException('El usuario y/o contraseña son incorrectos');
    }

    if (await this.utilSvc.checkPassword(password, user.password)) {
      // TODO: Obtener la informacion a enviar
      const { password, ...payload } = user

      // TODO: Generar refresh token por 7d
      const refresh = await this.utilSvc.generateJWT(payload, '7d');
      const hashRT = await this.utilSvc.hash(refresh);
      await this.authSvc.updateHash(payload.id, hashRT);

      // TODO: Generar token de acceso por 1h
      payload.hash = hashRT;
      const jwt = await this.utilSvc.generateJWT(payload, '1h');

      return { access_token: jwt, refresh_token: hashRT }
    } else {
      throw new UnauthorizedException('El usuario y/o contraseña son incorrectos');
    }
  }

  @Get("me")
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Extrae el ID del usuario desde el token y busca la informacion actualizada en la DB' })
  public async GetProfile(@Req() request: any) {
    const session = request['user'];
    const user = await this.authSvc.getUserById(session.id);
    if (!user) throw new UnauthorizedException('Usuario no encontrado');
    const { password, hash, ...safeUser } = user;
    return safeUser;
  }


  @Post("refresh")
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Recibe un "Refresh token", valida que no haya expirado y entrega un nuevo "Access Token"' })
  public async RefreshToken(@Req() request: any) {
    // TODO: Obtener el usuario en sesion
    const userSession = request['user'];
    const user = await this.authSvc.getUserById(userSession.id);

    if (!user || !user.hash) throw new AppException('Acceso denegado', HttpStatus.FORBIDDEN, '0');
    //TODO: Comparar el token recibido con el token guardado
    if (userSession.hash != user.hash) throw new AppException('Token invalido', HttpStatus.FORBIDDEN, '0');
    //TODO: Si el token es valido se genera un nuevo token
    return await this.generateNewTokens(user);
  }


  @Post("logout")
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Invalida los tokens en el lado del servidor y limpia los cookies' })
  public async logout(@Req() request: any) {
    const session = request['user'];
    await this.authSvc.updateHash(session.id, null);
  }
}


//Realizar un frontend con este backend que hemos realizado usando cualquier framework, y que esten todo lo de seguridad implementado

//hacer un metodo que devuelva los dos string en un objeto y mandar el objeto en el return del refresh