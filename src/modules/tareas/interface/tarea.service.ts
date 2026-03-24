import { Inject, Injectable } from "@nestjs/common";
import { CreateTaskDto } from './../dto/create-task-dto';
import { Client } from "pg";
import { UpdateTaskDto } from "../dto/update.-task.dto";
import { Prisma, task } from "@prisma/client";
import { PrismaService } from "src/prisma.service";
import { Task } from "../entity/task.entity";

@Injectable()
export class TaskService {

    constructor(
        private prisma: PrismaService
    ) {

    }

    public async getTasks(id: number): Promise<Task[] | any[]> {
        const tasks = await this.prisma.task.findMany({
            where: {
                user_id: id
            }
        });
        return tasks;
    }

    public async getTaskById(id: number, user_id: number): Promise<Task | any> {
        const task = await this.prisma.task.findFirst({
            where: { id, user_id }
        });

        return task;
    }

    public async insertTask(task: CreateTaskDto, userId: number): Promise<any> {
        const newtask = await this.prisma.task.create({
            data: {
                ...task,
                user_id: userId
            }
        });

        return newtask;
    }

    public async updateTask(id: number, taskUpdate: UpdateTaskDto, user_id: number): Promise<any> {
        const existTask = await this.prisma.task.findFirst({ where: { id, user_id: user_id } });

        if (!existTask) return null;

        const task = await this.prisma.task.update({
            where: { id, user_id },
            data: taskUpdate
        });

        return task;
    }

    public async deleteTask(id: number, user_id: number): Promise<boolean> {
        const task = await this.prisma.task.findFirst({
            where: { id, user_id }
        });

        if (!task) {
            throw new Error("Task not found or access denied");
        }

        await this.prisma.task.delete({
            where: { id }
        });

        return true

    }
}