import { Injectable } from '@nestjs/common';

@Injectable()
export class TareaService {
  public Tareas(): string {
    return 'Listado de tareas';
  }
}
