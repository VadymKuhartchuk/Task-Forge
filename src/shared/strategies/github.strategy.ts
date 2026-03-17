import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportStrategy } from '@nestjs/passport'
import { Profile, Strategy } from 'passport-github2'

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
	constructor(private config: ConfigService) {
		super({
			clientID: config.getOrThrow<string>('GITHUB_CLIENT_ID'),
			clientSecret: config.getOrThrow<string>('GITHUB_CLIENT_SECRET'),
			callbackURL: config.getOrThrow<string>('GITHUB_CALLBACK_URL'),
			scope: ['user:email']
		})
	}

	validate(accessToken: string, refreshToken: string, profile: Profile) {
		return {
			email: profile.emails?.[0]?.value,
			firstName: profile.displayName?.split(' ')[0],
			lastName: profile.displayName?.split(' ')[1],
			avatar: profile.photos?.[0]?.value,
			providerId: profile.id
		}
	}
}
