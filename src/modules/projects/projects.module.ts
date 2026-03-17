import { Module } from '@nestjs/common'

import { SharedModule } from '@/shared/shared.module'

import { ProjectsController } from './projects.controller'
import { ProjectsRepository } from './projects.repository'
import { ProjectsService } from './projects.service'

@Module({
	imports: [SharedModule],
	controllers: [ProjectsController],
	providers: [ProjectsService, ProjectsRepository]
})
export class ProjectsModule {}
