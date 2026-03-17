import {
	ConflictException,
	Injectable,
	UnauthorizedException
} from '@nestjs/common'
import { hash, verify } from 'argon2'
import { AuthProvider } from 'generated/prisma/enums'

import { OAuthUserPayload } from '@/shared/types'

import { AuthRepository } from './auth.repository'
import type { LoginRequest, RegisterRequest } from './dto/requests'
import type { AuthResponse } from './dto/responses'
import { TokensService } from './tokens/tokens.service'

@Injectable()
export class AuthService {
	constructor(
		private readonly tokensService: TokensService,
		private readonly authRepository: AuthRepository
	) {}

	async register(data: RegisterRequest): Promise<AuthResponse> {
		const { email, password } = data

		const existingUser = await this.authRepository.findUserByEmail(email)

		if (existingUser) {
			throw new ConflictException('User with this email already exists')
		}

		const hashedPassword = await hash(password)

		const user = await this.authRepository.createUserWithAccount(
			email,
			hashedPassword
		)

		return this.tokensService.generate(user.id)
	}

	async login(data: LoginRequest): Promise<AuthResponse> {
		const { email, password } = data

		const account = await this.authRepository.findAccountByEmail(email)

		if (!account || !account.password) {
			throw new UnauthorizedException('Invalid credentials')
		}

		const isValid = await verify(account.password, password)

		if (!isValid) {
			throw new UnauthorizedException('Invalid credentials')
		}

		return this.tokensService.generate(account.userId)
	}

	async refresh(refreshToken: string): Promise<AuthResponse> {
		const userId = await this.tokensService.verify(refreshToken)

		if (!userId) {
			throw new UnauthorizedException('Invalid refresh token')
		}

		return this.tokensService.generate(userId)
	}

	async validateOAuthLogin(
		user: OAuthUserPayload,
		provider: AuthProvider
	): Promise<AuthResponse> {
		const { email, firstName, lastName, avatar, providerId } = user

		const account = await this.authRepository.findOAuthAccount(
			provider,
			providerId
		)

		if (account) {
			return this.tokensService.generate(account.userId)
		}

		const existingUser = await this.authRepository.findUserByEmail(email)

		if (existingUser) {
			await this.authRepository.linkOAuthAccount(
				existingUser.id,
				provider,
				providerId
			)

			return this.tokensService.generate(existingUser.id)
		}

		const newUser = await this.authRepository.createOAuthUser({
			email,
			firstName,
			lastName,
			avatar,
			provider,
			providerId
		})

		return this.tokensService.generate(newUser.id)
	}
}
