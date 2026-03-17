import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString } from 'class-validator'

export class CreateCommentRequest {
	@ApiProperty({
		example: 'Looks good to me',
		description: 'Comment content'
	})
	@IsNotEmpty()
	@IsString()
	content: string

	@ApiProperty({
		example: 'cuid-task-id',
		description: 'Parent task id'
	})
	@IsNotEmpty()
	@IsString()
	taskId: string
}
