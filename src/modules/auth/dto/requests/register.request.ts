import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsStrongPassword } from 'class-validator'

export class RegisterRequest {
	@ApiProperty({ example: 'user@mail.com' })
	@IsEmail()
	email: string

	@ApiProperty({
		example: 'StrongPassword123!',
		description:
			'Password must contain uppercase, lowercase, number and symbol'
	})
	@IsStrongPassword({
		minLength: 8,
		minLowercase: 1,
		minUppercase: 1,
		minNumbers: 1,
		minSymbols: 1
	})
	password: string
}
