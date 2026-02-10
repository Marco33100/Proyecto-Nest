import { Module } from '@nestjs/common';
import { TareaModule } from './modules/tareas/interface/tarea.module';
import { AuthModule } from './modules/auth/interface/auth.module';

@Module({
  imports: [TareaModule, AuthModule],
})
export class AppModule {}
