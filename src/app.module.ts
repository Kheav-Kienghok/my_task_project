import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TasksModule, 
    TypeOrmModule.forRoot({
        type: 'postgres',
        host: 'ep-sparkling-recipe-ah7oqc17-pooler.c-3.us-east-1.aws.neon.tech',
        port: 5432,
        username: 'admin',
        password: 'Admin12345#67890',
        database: 'task-management',
        autoLoadEntities: true,
        synchronize: true,
    }),
   ],
})
export class AppModule {}
