import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class CreateProjectRequest {
	@ApiProperty({ example: 'New Project', description: 'Project name' })
	@IsNotEmpty()
	@IsString()
	name: string

	@ApiPropertyOptional({
		example: 'This is new project',
		description: 'Project description'
	})
	@IsOptional()
	@IsString()
	description?: string
}
