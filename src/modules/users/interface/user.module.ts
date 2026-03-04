import { Module } from "@nestjs/common";
import { UsersService } from './user.service';
import { UserController } from './user.controller';
import { databaseProviders } from '../../../common/providers/database.provider';
import { PrismaService } from "src/prisma.service";

@Module({
    controllers: [UserController],
    providers: [
        UsersService, PrismaService, databaseProviders[0]
    ],
})
export class UsersModule {}