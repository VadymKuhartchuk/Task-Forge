import { Injectable, UnauthorizedException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'

import { JwtPayload } from '@/shared/types'

import type { AuthResponse } from '../dto/responses'

@Injectable()
export class TokensService {
	private readonly JWT_ACCESS_TOKEN_TTL: number
	private readonly JWT_REFRESH_TOKEN_TTL: number

	constructor(
		private readonly config: ConfigService,
		private readonly jwt: JwtService
	) {
		this.JWT_ACCESS_TOKEN_TTL = Number(
			config.getOrThrow<string>('JWT_ACCESS_TOKEN_TTL')
		)
		this.JWT_REFRESH_TOKEN_TTL = Number(
			config.getOrThrow<string>('JWT_REFRESH_TOKEN_TTL')
		)
	}

	async generate(userId: string): Promise<AuthResponse> {
		const payload: JwtPayload = {
			sub: userId
		}

		const accessToken = await this.jwt.signAsync(payload, {
			expiresIn: this.JWT_ACCESS_TOKEN_TTL
		})

		const refreshToken = await this.jwt.signAsync(payload, {
			expiresIn: this.JWT_REFRESH_TOKEN_TTL
		})

		return { accessToken, refreshToken }
	}

	async verify(token: string) {
		try {
			const payload: JwtPayload = await this.jwt.verifyAsync(token, {
				secret: this.config.getOrThrow<string>('JWT_SECRET')
			})

			return payload.sub
		} catch {
			throw new UnauthorizedException('Invalid refresh token')
		}
	}
}
