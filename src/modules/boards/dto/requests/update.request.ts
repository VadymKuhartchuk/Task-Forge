import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'

export class UpdateBoardRequest {
	@ApiPropertyOptional({
		example: 'In Progress',
		description: 'Board name'
	})
	@IsOptional()
	@IsString()
	name?: string
}

