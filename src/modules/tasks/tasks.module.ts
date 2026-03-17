import { Module } from '@nestjs/common'

import { SharedModule } from '@/shared/shared.module'

import { TasksController } from './tasks.controller'
import { TasksRepository } from './tasks.repository'
import { TasksService } from './tasks.service'

@Module({
	imports: [SharedModule],
	controllers: [TasksController],
	providers: [TasksService, TasksRepository]
})
export class TasksModule {}
