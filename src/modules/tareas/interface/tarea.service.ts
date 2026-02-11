import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from '../dto/create-task-dto';

@Injectable()
export class TareaService {
  private tasks: any[] = [];

  public getTasks(): any[] {
    return this.tasks;
  }
  public getTaskById(id: number): any {
    var task = this.tasks.find( (data) => data.id == id);

    return task;
  }

  public insertTask(task: CreateTaskDto): any {
    var id = this.tasks.length + 1;
    var position = this.tasks.push({
      ...task,
      id,
    });
    //task.id = id;

    return this.tasks[position -1];
  }

  public updateTask(id: number, task: any): any {
    const taskUpdated = this.tasks.map((data) => {
      if (data.id == id){
        if (task.name) data.name = task.name;
        if (task.descripcion) data.descripcion = task.descripcion;
        if (task.priority !=null) data.priority = task.priority

        return data;
      }
      return taskUpdated;
    });
    return task;
  }

  public deleteTask(id: number): string {
    const array = this.tasks.filter(data => data.id !=id);
    this.tasks = array;

    return `Eliminando la tarea ${id}`;
  }
}
