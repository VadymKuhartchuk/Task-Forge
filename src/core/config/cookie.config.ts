import { ConfigService } from '@nestjs/config'
import { CookieOptions } from 'express'

export function getCookieConfig(config: ConfigService): CookieOptions {
	return {
		httpOnly: true,
		secure: config.getOrThrow<string>('NODE_ENV') === 'production',
		sameSite: 'lax',
		domain: config.getOrThrow<string>('COOKIES_DOMAIN'),
		maxAge: Number(config.getOrThrow<string>('JWT_REFRESH_TOKEN_TTL'))
	}
}
