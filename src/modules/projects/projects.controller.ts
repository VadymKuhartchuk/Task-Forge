import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Patch,
	Post
} from '@nestjs/common'
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger'

import { CurrentUser, Protected } from '@/shared/decorators'

import { CreateProjectRequest, UpdateProjectRequest } from './dto/requests'
import { ProjectsService } from './projects.service'

@ApiBearerAuth()
@Controller('projects')
export class ProjectsController {
	constructor(private readonly projectsService: ProjectsService) {}

	@Protected()
	@Get()
	@ApiOperation({ summary: 'Get all user projects' })
	@ApiResponse({ status: 200, description: 'Projects list' })
	findAll(@CurrentUser() userId: string) {
		return this.projectsService.findAll(userId)
	}

	@Protected()
	@Get(':id')
	@ApiOperation({ summary: 'Get project by id' })
	@ApiResponse({ status: 200, description: 'Project found' })
	findOne(@Param('id') id: string) {
		return this.projectsService.findOne(id)
	}

	@Protected()
	@Post()
	@ApiOperation({ summary: 'Create new project' })
	@ApiResponse({ status: 201, description: 'Project created' })
	create(@Body() dto: CreateProjectRequest, @CurrentUser() userId: string) {
		return this.projectsService.create(dto, userId)
	}

	@Protected()
	@Patch(':id')
	@ApiOperation({ summary: 'Update project' })
	@ApiResponse({ status: 200, description: 'Project updated' })
	update(@Param('id') id: string, @Body() dto: UpdateProjectRequest) {
		return this.projectsService.update(id, dto)
	}

	@Protected()
	@Delete(':id')
	@ApiOperation({ summary: 'Delete project' })
	@ApiResponse({ status: 200, description: 'Project deleted' })
	delete(@Param('id') id: string) {
		return this.projectsService.delete(id)
	}
}
