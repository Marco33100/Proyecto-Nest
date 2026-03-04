import { Inject, Injectable } from "@nestjs/common";
import { CreateTaskDto } from './../dto/create-task-dto';
import { Client } from "pg";
import { Task } from "../entity/task.entity";
import { UpdateTaskDto } from "../dto/update.-task.dto";
import { Prisma } from "@prisma/client";
import { PrismaService } from "src/prisma.service";

@Injectable()
export class TaskService {

    constructor(
        @Inject('DATABASE_CONNECTION') private db: Client,
        private prisma: PrismaService
    ) { }
    // Creacion variable task(tareas)
    private tasks: any[] = [];

    public async getTasks(): Promise<any[]> {
        const task = await this.prisma.task.findMany();
        return task;
    }

    public async getTaskById(id: number): Promise<any> {
        const task = await this.prisma.task.findUniqueOrThrow({ 
        where: { id: id }
     });
        return task;
    }

    public async insertTask(task: CreateTaskDto): Promise<any> {
        const newTask = await this.prisma.task.create({
            data: task
        });
        return newTask;
    }

    public async updateTask(id:number, taskUpdated: UpdateTaskDto): Promise<any>{
          const task = await this.prisma.task.update({
            where: { id },
            data: taskUpdated
          });
          return task; 
        }

    public async deleteTask(id: number): Promise<boolean> {
        const task = await this.prisma.task.delete({
            where: { id }
        });

        return task ? true : false;
    }
}