import { Injectable, NotFoundException } from '@nestjs/common'
import { User } from 'generated/prisma/browser'

import { PrismaService } from '@/infrastructure/prisma/prisma.service'

import { UpdateUserRequest } from './dto/requests'

@Injectable()
export class UserRepository {
	constructor(private readonly prisma: PrismaService) {}

	async findUserById(id: string): Promise<User> {
		const user = await this.prisma.user.findUnique({ where: { id } })

		if (!user) throw new NotFoundException(`User not found`)

		return user
	}

	async updateUser(id: string, data: UpdateUserRequest): Promise<User> {
		await this.findUserById(id)

		return this.prisma.user.update({ where: { id }, data })
	}
}
