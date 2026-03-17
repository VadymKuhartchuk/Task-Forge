import { Module } from '@nestjs/common'

import { UserRepository } from './repositories/user.repository'
import { GithubStrategy } from './strategies/github.strategy'
import { GoogleStrategy } from './strategies/google.strategy'
import { JwtStrategy } from './strategies/jwt.strategy'

@Module({
	providers: [JwtStrategy, GoogleStrategy, GithubStrategy, UserRepository],
	exports: [JwtStrategy, GoogleStrategy, GithubStrategy, UserRepository]
})
export class SharedModule {}
