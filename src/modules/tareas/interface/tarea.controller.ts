import { Body, Controller, Delete, Get, HttpCode, HttpException, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { TaskService } from "./tarea.service";
import { CreateTaskDto } from './../dto/create-task-dto';
import { UpdateTaskDto } from "../dto/update.-task.dto";
import { ApiOperation, ApiParam, ApiTags } from "@nestjs/swagger";

@ApiTags('task')
@Controller('api/task')
export class TaskController{
    constructor(private readonly tareaService: TaskService) { }
    
    @Get()
    @ApiOperation({ summary: 'Lista de las tareas disponibles' })
    public async getTasks():Promise<any[]>{
        return await this.tareaService.getTasks();
    }

    // %27%20OR%20%271%27=%271
    // ' OR '1' = '1
    // ' UNION SELECT * FROM users
    //! GET http:localhost:3000/api/task
    @Get(":id")
    public async getTaskById(@Param("id", ParseIntPipe) id: number): Promise<any>{
        let task = await this.tareaService.getTaskById(id);

        if(task) return task;
        else throw new HttpException("Task Not Found",HttpStatus.NOT_FOUND);
            
    }

    //* PosT http:localhost:3000/api/task
    @Post()
    public async insertTask(@Body() task:CreateTaskDto):Promise<any>{
        return await this.tareaService.insertTask(task);
    }
    
    //! PUT http:localhost:3000/api/task
    @Put(":id")
    public async updateTask(@Param("id", ParseIntPipe) id: number, @Body() task:UpdateTaskDto): Promise<any>{
        return await this.tareaService.updateTask(id, task);
    }

    //! Delete http:localhost:3000/api/task:id
    @Delete(":id")
    @HttpCode(HttpStatus.OK)
    public async deleteTask(@Param("id", ParseIntPipe) id:number): Promise<boolean>{
        const result = await this.tareaService.deleteTask(id);
        if(!result)
            throw new HttpException("No se puede eliminar la tarea", HttpStatus.INTERNAL_SERVER_ERROR)
        return result;
    }

    
}