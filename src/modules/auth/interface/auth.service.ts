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

  public async updateHash(user_id: number, hash: string | null): Promise<User> {
    return await this.prisma.user.update({
      where: { id: user_id },
      data: { hash }
    });
  }

  public async getUserById(id: number): Promise<User | null> {
    return this.prisma.user.findFirst({
      where: { id }
    });
  }

  public logIn(): string {
    return 'Sesión exitosa';
  }
}
