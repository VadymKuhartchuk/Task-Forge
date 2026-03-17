import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator'

export class LoginRequest {
	@ApiProperty({ example: 'user@mail.com' })
	@IsEmail()
	email: string

	@ApiProperty({ example: 'StrongPassword123!' })
	@IsString()
	@MinLength(6)
	@MaxLength(100)
	password: string
}
