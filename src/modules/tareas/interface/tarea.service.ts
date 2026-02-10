import { Injectable } from '@nestjs/common';

@Injectable()
export class TareaService {
  public getTasks(): string {
    return 'Listado de Tareas';
  }
  public getTaskById(id: number): string {
    return `Se obtiene la tarea ${id}`;
  }
  public insertTask(task: any): any {
    return task;
  }
  public updateTask(id: number, task: any): any {
    return task;
  }

  public deleteTask(id: number): string {
    return `Eliminnando la tarea ${id}`;
  }
}
