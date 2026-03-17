import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString } from 'class-validator'

export class CreateBoardRequest {
	@ApiProperty({ example: 'Backlog', description: 'Board name' })
	@IsNotEmpty()
	@IsString()
	name: string

	@ApiProperty({
		example: 'cuid-project-id',
		description: 'Parent project id'
	})
	@IsNotEmpty()
	@IsString()
	projectId: string
}

