import { Module } from '@nestjs/common';
import { TareaModule } from './modules/tareas/interface/tarea.module';

@Module({
  imports: [TareaModule],
})
export class AppModule {}
