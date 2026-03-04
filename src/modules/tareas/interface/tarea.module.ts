import { Module } from "@nestjs/common";
import { TaskService } from './tarea.service';
import { TaskController } from './tarea.controller';
import { databaseProviders } from '../../../common/providers/database.provider';
import { PrismaService } from "src/prisma.service";

@Module({
    controllers: [TaskController],
    providers: [
        TaskService, databaseProviders[0], PrismaService 
    ],
})
export class TaskModule {}