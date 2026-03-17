import { Injectable } from '@nestjs/common'
import { AuthProvider } from 'generated/prisma/enums'

import { PrismaService } from '@/infrastructure/prisma/prisma.service'

import { CreateOAuthUserRequest } from './dto/requests'

@Injectable()
export class AuthRepository {
	constructor(private readonly prisma: PrismaService) {}

	findUserByEmail(email: string) {
		return this.prisma.user.findUnique({ where: { email } })
	}

	findAccountByEmail(email: string) {
		return this.prisma.account.findFirst({
			where: { provider: AuthProvider.CREDENTIALS, providerId: email }
		})
	}

	findOAuthAccount(provider: AuthProvider, providerId: string) {
		return this.prisma.account.findUnique({
			where: {
				provider_providerId: {
					provider,
					providerId
				}
			}
		})
	}

	async linkOAuthAccount(
		userId: string,
		provider: AuthProvider,
		providerId: string
	) {
		return this.prisma.account.create({
			data: {
				userId,
				provider,
				providerId
			}
		})
	}

	createUserWithAccount(email: string, hashedPassword: string) {
		return this.prisma.$transaction(async tx => {
			const user = await tx.user.create({ data: { email } })

			await tx.account.create({
				data: {
					userId: user.id,
					provider: AuthProvider.CREDENTIALS,
					providerId: email,
					password: hashedPassword
				}
			})

			return user
		})
	}

	async createOAuthUser(data: CreateOAuthUserRequest) {
		return this.prisma.$transaction(async tx => {
			const user = await tx.user.create({
				data: {
					email: data.email,
					firstName: data.firstName,
					lastName: data.lastName,
					avatar: data.avatar
				}
			})

			await tx.account.create({
				data: {
					userId: user.id,
					provider: data.provider,
					providerId: data.providerId
				}
			})

			return user
		})
	}
}
