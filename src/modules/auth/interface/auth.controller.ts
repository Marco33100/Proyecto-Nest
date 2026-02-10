import { Controller, Get } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('')
export class AuthController {
  constructor(private readonly authSvc: AuthService) {}

  @Get('')
  public logIn(): string {
    return this.authSvc.logIn();
  }
}
