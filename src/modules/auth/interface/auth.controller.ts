import { Controller, Get } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('')
export class AuthController {
  constructor(private readonly authSvc: AuthService) {}

  @Get('api')
  public logIn(): string {
    return this.authSvc.logIn();
  }
}
