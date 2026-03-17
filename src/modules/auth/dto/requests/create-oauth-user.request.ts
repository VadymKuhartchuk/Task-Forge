import { IsEmail, IsEnum, IsOptional, IsString } from 'class-validator'
import { AuthProvider } from 'generated/prisma/enums'

export class CreateOAuthUserRequest {
	@IsEmail()
	email: string

	@IsOptional()
	@IsString()
	firstName?: string

	@IsOptional()
	@IsString()
	lastName?: string

	@IsOptional()
	@IsString()
	avatar?: string

	@IsEnum(AuthProvider)
	provider: AuthProvider

	@IsString()
	providerId: string
}
