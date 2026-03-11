import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) { }

  public async getUserByUsername(username: string): Promise<User | null> {
    return this.prisma.user.findFirst({
      where: { username }
    });
  }

  public logIn(): string {
    return 'Sesión exitosa';
  }
}
