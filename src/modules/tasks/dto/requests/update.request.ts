import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsEnum, IsOptional, IsString } from 'class-validator'
import { TaskPriority, TaskStatus } from 'generated/prisma/client'

export class UpdateTaskRequest {
	@ApiPropertyOptional({
		example: 'Implement login v2',
		description: 'Task title'
	})
	@IsOptional()
	@IsString()
	title?: string

	@ApiPropertyOptional({
		example: 'Updated description',
		description: 'Task description'
	})
	@IsOptional()
	@IsString()
	description?: string

	@ApiPropertyOptional({
		enum: TaskStatus,
		example: TaskStatus.IN_PROGRESS,
		description: 'Task status'
	})
	@IsOptional()
	@IsEnum(TaskStatus)
	status?: TaskStatus

	@ApiPropertyOptional({
		enum: TaskPriority,
		example: TaskPriority.HIGH,
		description: 'Task priority'
	})
	@IsOptional()
	@IsEnum(TaskPriority)
	priority?: TaskPriority

	@ApiPropertyOptional({
		example: 'cuid-user-id',
		description: 'Assignee user id'
	})
	@IsOptional()
	@IsString()
	assigneeId?: string

	@ApiPropertyOptional({
		example: 'cuid-board-id',
		description: 'Board id'
	})
	@IsOptional()
	@IsString()
	boardId?: string
}
