import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiOperation } from '@nestjs/swagger';
import { AuthDto } from '../dto/AuthDto';
import { JwtService } from '@nestjs/jwt';

@Controller('')
export class AuthController {
  constructor(private readonly authSvc: AuthService,
    private readonly jwt: JwtService
  ) { }

  //POST /register/ 201

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verifica las credenciales y genera un AWT' })
  public async logIn(@Body() auth: AuthDto): Promise<string> {
    const { username, password } = auth;

    const jwt = await this.jwt.signAsync(auth, { secret: process.env.JWT_SECRET });

    // TODO: Verificar usuario y contraseña

    // TODO: Obtener la informacion a enviar

    // TODO: Generar token de acceso por 60s

    // TODO: Generar refresh token por 7d
    return this.authSvc.logIn();
  }

  @Get("me")
  @ApiOperation({ summary: 'Extrae el ID del usuario desde el token y busca la informacion' })
  public async GetProfile() { }

  @Post("refresh")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Recube un "Refresh token", valida que no haya expirado y entrega un nuevo "Access Token"' })
  public async RefreshToken() { }

  @Post("logout")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Invalida los tokens en el lado del servidor y limpia los cookies' })
  public async logout() { }
}
