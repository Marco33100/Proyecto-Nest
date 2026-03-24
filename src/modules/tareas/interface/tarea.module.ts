import { Module } from "@nestjs/common";
import { TaskService } from './tarea.service';
import { TaskController } from './tarea.controller';
import { databaseProviders } from '../../../common/providers/database.provider';
import { PrismaService } from "src/prisma.service";
import { UtilService } from "src/common/services/util.service";

@Module({
    controllers: [TaskController],
    providers: [
        TaskService, 
        databaseProviders[0], 
        PrismaService, 
        UtilService 
    ],
})
export class TaskModule {}