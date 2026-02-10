import { Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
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
  public getTaskById(@Param('id') id: string): any {
    return this.tareaService.getTaskById(parseInt(id));
  }
  // POST http://localhost:3000/task
  @Post()
  public insertTask(task: any): any {
    return this.tareaService.insertTask(task);
  }

  // PUT http://localhost:3000/task/:id
  @Put(':id')
  public updateTask(id: number, task: any): any {
    return this.tareaService.updateTask(id, task);
  }

  // DELETE http://localhost:3000/task/:id
  @Delete(':id')
  public deleteTask(id: number): any {
    return this.tareaService.deleteTask(id);
  }
}
