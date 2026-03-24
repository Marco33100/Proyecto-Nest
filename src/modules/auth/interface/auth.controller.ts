import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiOperation } from '@nestjs/swagger';
import { AuthDto } from '../dto/AuthDto';
import { UtilService } from 'src/common/services/util.service';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authSvc: AuthService,
    private readonly utilSvc: UtilService
  ) { }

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

      // TODO: Generar token de acceso por 60s
      const jwt = await this.utilSvc.generateJWT(payload);


      // TODO: Generar refresh token por 7d
      const refresh = await this.utilSvc.generateJWT(payload, '7d');

      return { access_token: jwt, refresh_token: refresh }
    } else {
      throw new UnauthorizedException('El usuario y/o contraseña son incorrectos');
    }
  }

  @Get("me")
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Extrae el ID del usuario desde el token y busca la informacion' })
  public async GetProfile(@Req() request: any) {
    const user = request['user'];
    return user;
  }

  @Post("refresh")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Recube un "Refresh token", valida que no haya expirado y entrega un nuevo "Access Token"' })
  public async RefreshToken() { }

  @Post("logout")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Invalida los tokens en el lado del servidor y limpia los cookies' })
  public async logout() { }
}
