import {
	Body,
	Controller,
	Delete,
	Get,
	NotFoundException,
	Param,
	Patch,
	Post,
	Query
} from '@nestjs/common'
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger'

import { CurrentUser, Protected } from '@/shared/decorators'

import { CreateTaskRequest, UpdateTaskRequest } from './dto/requests'
import { TasksService } from './tasks.service'

@Protected()
@ApiBearerAuth()
@Controller('tasks')
export class TasksController {
	constructor(private readonly tasksService: TasksService) {}

	@Get()
	@ApiOperation({ summary: 'Get tasks list' })
	@ApiResponse({ status: 200, description: 'Tasks list' })
	findMany(
		@Query('projectId') projectId: string,
		@Query('boardId') boardId?: string
	) {
		if (!boardId && !projectId) {
			throw new NotFoundException('Tasks not found')
		}

		if (boardId) {
			return this.tasksService.findAllByBoard(boardId)
		} else {
			return this.tasksService.findAllByProject(projectId)
		}
	}

	@Get(':id')
	@ApiOperation({ summary: 'Get task by id' })
	@ApiResponse({ status: 200, description: 'Task found' })
	findOne(@Param('id') id: string) {
		return this.tasksService.findOne(id)
	}

	@Post()
	@ApiOperation({ summary: 'Create new task' })
	@ApiResponse({ status: 201, description: 'Task created' })
	create(@CurrentUser() userId: string, @Body() dto: CreateTaskRequest) {
		return this.tasksService.create(dto, userId)
	}

	@Patch(':id')
	@ApiOperation({ summary: 'Update task' })
	@ApiResponse({ status: 200, description: 'Task updated' })
	update(@Param('id') id: string, @Body() dto: UpdateTaskRequest) {
		return this.tasksService.update(id, dto)
	}

	@Delete(':id')
	@ApiOperation({ summary: 'Delete task' })
	@ApiResponse({ status: 200, description: 'Task deleted' })
	delete(@Param('id') id: string) {
		return this.tasksService.delete(id)
	}
}
