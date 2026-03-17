import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'

export class UpdateProjectRequest {
	@ApiPropertyOptional({
		example: 'Updated Project',
		description: 'Project name'
	})
	@IsOptional()
	@IsString()
	name?: string

	@ApiPropertyOptional({
		example: 'This is updated project',
		description: 'Project description'
	})
	@IsOptional()
	@IsString()
	description?: string
}
