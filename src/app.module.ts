import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { TasksModule } from './tasks/tasks.module';
import {} from 'cache-manager'
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [CacheModule.register({ isGlobal: true }), ConfigModule.forRoot({ isGlobal: true }), PrismaModule, AuthModule, TasksModule]
})
export class AppModule {}
