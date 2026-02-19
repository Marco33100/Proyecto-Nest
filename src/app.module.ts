import { Module } from '@nestjs/common';
import { TaskModule } from './modules/tareas/interface/tarea.module';
import { AuthModule } from './modules/auth/interface/auth.module';

@Module({
  imports: [TaskModule, AuthModule],
})
export class AppModule {}
