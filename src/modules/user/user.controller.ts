import { Body, Controller, Get, Patch } from '@nestjs/common'
import {
	ApiBearerAuth,
	ApiBody,
	ApiOkResponse,
	ApiOperation,
	ApiUnauthorizedResponse
} from '@nestjs/swagger'

import { CurrentUser, Protected } from '@/shared/decorators'
import { UpdateUserRequest } from '@/shared/repositories/dto/requests'

import { UserService } from './user.service'

@ApiBearerAuth()
@Controller('users')
export class UserController {
	constructor(private readonly userService: UserService) {}

	@Protected()
	@ApiOperation({ summary: 'Get current user profile' })
	@ApiOkResponse({ description: 'Profile returned successfully' })
	@ApiUnauthorizedResponse({ description: 'Unauthorized' })
	@Get('profile')
	getProfile(@CurrentUser() userId: string) {
		return this.userService.getProfile(userId)
	}

	@Protected()
	@ApiOperation({ summary: 'Update current user profile' })
	@ApiBody({ type: UpdateUserRequest })
	@ApiOkResponse({ description: 'Profile updated successfully' })
	@ApiUnauthorizedResponse({ description: 'Unauthorized' })
	@Patch('profile')
	updateProfile(
		@CurrentUser() userId: string,
		@Body() data: UpdateUserRequest
	) {
		return this.userService.updateProfile(userId, data)
	}
}
