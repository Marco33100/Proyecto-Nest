import { Inject, Injectable } from '@nestjs/common';
import { Client } from 'pg';
import { PrismaService } from 'src/prisma.service';
import { CreateUserDto } from './../dto/create-user-dto';
import { UpdateUserDto } from '../dto/update-user-dto';
import { User } from '../entity/user.entity';

@Injectable()
export class UsersService {

    constructor(
        @Inject('DATABASE_CONNECTION') private db: Client,
        private prisma: PrismaService
    ) { }

    public async getUsers(id: number): Promise<User[] | any> {
        return this.prisma.user.findMany({
            orderBy: {
                id: 'asc'
            },
            select: {
                id: true,
                name: true,
                lastname: true,
                username: true,
                password: true,
                created_at: true,
            },
            where: {
                id: {
                    not: id
                }
            }
        });
    }

    public async getUserById(id: number): Promise<User | any> {
        const user = await this.prisma.user.findUniqueOrThrow({
            where: { id: id },
            select: {
                id: true,
                name: true,
                lastname: true,
                username: true,
                password: true,
                created_at: true,
            }
        });
        return user;
    }

    public async insertUser(user: CreateUserDto): Promise<User | any> {
        const newUser = await this.prisma.user.create({
            data: user,
            select: {
                id: true,
                name: true,
                lastname: true,
                username: true,
                password: true,
                created_at: true,
            }
        });
        return newUser;
    }

    public async updateUser(id: number, userUpdated: UpdateUserDto): Promise<User | any> {
        const user = await this.prisma.user.update({
            where: { id },
            data: userUpdated,
            select: {
                id: true,
                name: true,
                lastname: true,
                username: true,
                password: true,
                created_at: true,
            }
        });
        return user;
    }

    public async deleteUser(id: number): Promise<boolean> {
        const user = await this.prisma.user.delete({
            where: { id }
        });

        return user ? true : false;
    }
}