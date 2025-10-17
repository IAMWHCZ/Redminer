import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { TasksService } from './tasks.service';
import { ExportModule } from '../export/export.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    ExportModule,
  ],
  providers: [TasksService],
})
export class TasksModule {}