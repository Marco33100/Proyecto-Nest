import { Body, Controller, Delete, Get, HttpCode, HttpException, HttpStatus, Param, ParseIntPipe, Post, Put, Req } from "@nestjs/common";
import { TaskService } from "./tarea.service";
import { CreateTaskDto } from './../dto/create-task-dto';
import { UpdateTaskDto } from "../dto/update.-task.dto";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "src/common/guards/auth.guard";
import { User } from "@prisma/client";
import { Task } from "../entity/task.entity";

@ApiTags('Task')

@UseGuards(AuthGuard)
@Controller('api/task')
export class TaskController {
    constructor(private readonly tareaService: TaskService) { }

    @Get()
    @ApiOperation({ summary: 'Lista las tareas disponibles' })

    public async getTasks(@Req() request: any): Promise<Task[]> {
        const user = request['user'] as User;
        console.log(user);
        return await this.tareaService.getTasks(Number(user.id));
    }

    // %27%20OR%20%271%27=%271
    // ' OR '1' = '1
    // ' UNION SELECT * FROM users
    //! GET http:localhost:3000/api/task
    @Get(":id")
    public async getTaskById(@Param("id", ParseIntPipe) id: number, @Req() request: any): Promise<any> {

        const user = request['user'] as User;
        console.log(user);
        let task = await this.tareaService.getTaskById(id, user.id);

        if (task) return task;
        else throw new HttpException("Task Not Found", HttpStatus.NOT_FOUND);

    }

    //* PosT http:localhost:3000/api/task
    @Post()
    public async insertTask(@Body() task: CreateTaskDto, @Req() request: any): Promise<any> {
        const user = request['user'] as User;
        task.user_id = user.id;
        return await this.tareaService.insertTask(task, user.id);
    }

    //! PUT http:localhost:3000/api/task
    @Put(":id")
    public async updateTask(@Param("id", ParseIntPipe) id: number, @Body() task: UpdateTaskDto, @Req() request: any): Promise<any> {
        const user = request['user'] as User;
        return this.tareaService.updateTask(id, task, user.id);
    }

    //! Delete http:localhost:3000/api/task:id
    @Delete(":id")
    @HttpCode(HttpStatus.OK)
    public async deleteTask(@Param("id", ParseIntPipe) id: number, @Req() request: any): Promise<boolean> {
        try {
            const user = request['user'] as User;
            return await this.tareaService.deleteTask(id, user.id);
        } catch (error) {
            throw new HttpException("Task Not Found", HttpStatus.NOT_FOUND);
        }
    }


}