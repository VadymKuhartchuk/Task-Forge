import { Injectable } from '@nestjs/common'

import { UpdateUserRequest } from '@/shared/repositories/dto/requests'
import { UserRepository } from '@/shared/repositories/user.repository'

@Injectable()
export class UserService {
	constructor(private readonly userRepository: UserRepository) {}

	getProfile(userId: string) {
		return this.userRepository.findUserById(userId)
	}

	updateProfile(userId: string, data: UpdateUserRequest) {
		return this.userRepository.updateUser(userId, data)
	}
}
