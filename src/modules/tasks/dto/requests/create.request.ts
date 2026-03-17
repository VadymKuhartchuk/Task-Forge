import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator'
import { TaskPriority, TaskStatus } from 'generated/prisma/client'

export class CreateTaskRequest {
	@ApiProperty({ example: 'Implement login', description: 'Task title' })
	@IsNotEmpty()
	@IsString()
	title: string

	@ApiPropertyOptional({
		example: 'User should be able to login with email and password',
		description: 'Task description'
	})
	@IsOptional()
	@IsString()
	description?: string

	@ApiProperty({
		enum: TaskStatus,
		example: TaskStatus.TODO,
		description: 'Task status'
	})
	@IsOptional()
	@IsEnum(TaskStatus)
	status?: TaskStatus

	@ApiProperty({
		enum: TaskPriority,
		example: TaskPriority.LOW,
		description: 'Task priority'
	})
	@IsOptional()
	@IsEnum(TaskPriority)
	priority?: TaskPriority

	@ApiProperty({
		example: 'cuid-project-id',
		description: 'Parent project id'
	})
	@IsNotEmpty()
	@IsString()
	projectId: string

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
