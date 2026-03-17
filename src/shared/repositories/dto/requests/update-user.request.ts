import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'

export class UpdateUserRequest {
	@ApiPropertyOptional({
		example: 'John',
		description: 'First name'
	})
	@IsOptional()
	@IsString()
	firstName?: string
	@ApiPropertyOptional({
		example: 'Doe',
		description: 'Last name'
	})
	@IsOptional()
	@IsString()
	lastName?: string

	@ApiPropertyOptional({
		example: '/uploads/avatars/avatar.png',
		description: 'User avatar url'
	})
	@IsOptional()
	@IsString()
	avatar?: string
}
