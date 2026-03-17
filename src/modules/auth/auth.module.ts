import { Module } from '@nestjs/common'

import { SharedModule } from '@/shared/shared.module'

import { AuthController } from './auth.controller'
import { AuthRepository } from './auth.repository'
import { AuthService } from './auth.service'
import { TokensModule } from './tokens/tokens.module'

@Module({
	imports: [TokensModule, SharedModule],
	controllers: [AuthController],
	providers: [AuthService, AuthRepository]
})
export class AuthModule {}
