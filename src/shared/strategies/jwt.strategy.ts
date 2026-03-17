import { Injectable, UnauthorizedException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportStrategy } from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt'

import { UserRepository } from '@/shared/repositories/user.repository'

import { JwtPayload } from '../types'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
	constructor(
		private readonly userRepository: UserRepository,
		private readonly config: ConfigService
	) {
		super({
			jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
			ignoreExpiration: false,
			secretOrKey: config.getOrThrow<string>('JWT_SECRET')
		})
	}

	async validate(payload: JwtPayload) {
		const user = await this.userRepository.findUserById(payload.sub)

		if (!user) {
			throw new UnauthorizedException('User not found')
		}
		return user
	}
}
