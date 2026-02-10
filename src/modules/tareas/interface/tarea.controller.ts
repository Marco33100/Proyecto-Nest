import { Controller, Get } from '@nestjs/common';
import { TareaService } from './tarea.service';

@Controller('tarea')
export class TareaController {
  constructor(private readonly tarea: TareaService) {}

  @Get()
  public Tarea(): string {
    return this.tarea.Tareas();
  }
}
