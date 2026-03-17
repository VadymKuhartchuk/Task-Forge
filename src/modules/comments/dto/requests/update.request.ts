import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'

export class UpdateCommentRequest {
	@ApiPropertyOptional({
		example: 'Updated comment content',
		description: 'Comment content'
	})
	@IsOptional()
	@IsString()
	content?: string
}
