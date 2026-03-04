import { Module } from '@nestjs/common';
import { TaskModule } from './modules/tareas/interface/tarea.module';
import { AuthModule } from './modules/auth/interface/auth.module';
import { UsersModule } from './modules/users/interface/user.module';

@Module({
  imports: [TaskModule, AuthModule, UsersModule],
})
export class AppModule {}
