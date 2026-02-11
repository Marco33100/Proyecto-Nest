import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { TareaService } from './tarea.service';

@Controller('api/task')
export class TareaController {
  constructor(private readonly tareaService: TareaService) {}

  @Get()
  public getTasks(): any {
    return this.tareaService.getTasks();
  }
  // GET http://localhost:3000/task/1
  @Get(':id')
  public getTaskById(@Param('id', ParseIntPipe) id: number): any {
    var task = this.tareaService.getTaskById(id);
    if(task) return task;

    else throw new HttpException('Task not found', HttpStatus.NOT_FOUND);
  }
  // POST http://localhost:3000/task
  @Post()
  public insertTask(@Body() task: any): any {
    return this.tareaService.insertTask(task);
  }

  // PUT http://localhost:3000/task/:id
  @Put(':id')
  public updateTask(@Param('id', ParseIntPipe) id: number, @Body() task: any): any {
    return this.tareaService.updateTask(id, task);
  }

  // DELETE http://localhost:3000/task/:id
  @Delete(':id')
  public deleteTask(@Param('id', ParseIntPipe) id: number) {
    return this.tareaService.deleteTask(id);
  }
}
