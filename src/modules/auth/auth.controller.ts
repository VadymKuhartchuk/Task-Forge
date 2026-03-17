import {
	Body,
	Controller,
	Get,
	Post,
	Req,
	Res,
	UnauthorizedException,
	UseGuards
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { AuthGuard } from '@nestjs/passport'
import { ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger'
import type { Request, Response } from 'express'

import { getCookieConfig } from '@/core/config'
import { OAuthUserPayload } from '@/shared/types'

import { AuthService } from './auth.service'
import { LoginRequest, RegisterRequest } from './dto/requests'

@Controller('auth')
export class AuthController {
	constructor(
		private readonly authService: AuthService,
		private readonly config: ConfigService
	) {}

	@Post('register')
	@ApiOperation({ summary: 'User registration' })
	@ApiResponse({
		status: 201,
		description: 'User registered successfully'
	})
	@ApiResponse({
		status: 409,
		description: 'User with this email already exists'
	})
	async register(
		@Body() data: RegisterRequest,
		@Res({ passthrough: true }) res: Response
	) {
		const { accessToken, refreshToken } =
			await this.authService.register(data)

		res.cookie('refreshToken', refreshToken, getCookieConfig(this.config))

		return { accessToken }
	}

	@Post('login')
	@ApiOperation({ summary: 'User login' })
	@ApiResponse({
		status: 200,
		description: 'User logged in successfully'
	})
	@ApiResponse({
		status: 401,
		description: 'Invalid credentials'
	})
	async login(
		@Body() data: LoginRequest,
		@Res({ passthrough: true }) res: Response
	) {
		const { accessToken, refreshToken } = await this.authService.login(data)

		res.cookie('refreshToken', refreshToken, getCookieConfig(this.config))

		return { accessToken }
	}

	@Post('logout')
	@ApiOperation({ summary: 'User logout' })
	@ApiResponse({
		status: 200,
		description: 'User logged out successfully'
	})
	@ApiResponse({
		status: 401,
		description: 'Invalid credentials'
	})
	logout(@Res({ passthrough: true }) res: Response) {
		res.clearCookie('refreshToken', getCookieConfig(this.config))

		return { ok: true }
	}

	@Post('refresh')
	@ApiOperation({ summary: 'Refresh access token' })
	@ApiResponse({ status: 200, description: 'Token refreshed successfully' })
	@ApiResponse({ status: 401, description: 'Invalid refresh token' })
	async refresh(
		@Req() req: Request,
		@Res({ passthrough: true }) res: Response
	) {
		const refreshToken = req.cookies['refreshToken'] as string

		if (!refreshToken) {
			throw new UnauthorizedException('Refresh token missing')
		}

		const { accessToken, refreshToken: newRefreshToken } =
			await this.authService.refresh(refreshToken)

		res.cookie(
			'refreshToken',
			newRefreshToken,
			getCookieConfig(this.config)
		)

		return { accessToken }
	}

	@Get('google')
	@UseGuards(AuthGuard('google'))
	@ApiOperation({
		summary: 'Start Google OAuth2 login',
		description:
			'Redirects the user to Google consent screen. This endpoint is typically opened in a browser.'
	})
	@ApiResponse({
		status: 302,
		description: 'Redirect to Google OAuth2 consent screen'
	})
	googleAuth() {}

	@Get('google/callback')
	@UseGuards(AuthGuard('google'))
	@ApiOperation({
		summary: 'Google OAuth2 callback',
		description:
			'Handles Google redirect back to the backend. Sets refresh token cookie and redirects to CLIENT_URL with accessToken query param.'
	})
	@ApiQuery({
		name: 'code',
		required: false,
		description:
			'Authorization code returned by Google. Present on successful authorization.'
	})
	@ApiQuery({
		name: 'state',
		required: false,
		description: 'OAuth state value (if used by the provider/client).'
	})
	@ApiQuery({
		name: 'error',
		required: false,
		description:
			'Error code returned by Google when authorization fails/cancelled.'
	})
	@ApiResponse({
		status: 302,
		description:
			'Redirect to CLIENT_URL with accessToken; refreshToken cookie is set'
	})
	@ApiResponse({
		status: 401,
		description: 'Unauthorized (OAuth validation failed)'
	})
	async googleAuthCallback(
		@Req() req: Request & { user: OAuthUserPayload },
		@Res() res: Response
	) {
		const { refreshToken, accessToken } =
			await this.authService.validateOAuthLogin(req.user, 'GOOGLE')

		res.cookie('refreshToken', refreshToken, getCookieConfig(this.config))

		res.redirect(
			`${this.config.getOrThrow<string>('CLIENT_URL')}?accessToken=${accessToken}`
		)
	}

	@Get('github')
	@UseGuards(AuthGuard('github'))
	githubAuth() {}

	@Get('github/callback')
	@UseGuards(AuthGuard('github'))
	async githubAuthCallback(
		@Req() req: Request & { user: OAuthUserPayload },
		@Res() res: Response
	) {
		const { refreshToken, accessToken } =
			await this.authService.validateOAuthLogin(req.user, 'GITHUB')

		res.cookie('refreshToken', refreshToken, getCookieConfig(this.config))

		res.redirect(
			`${this.config.getOrThrow<string>('CLIENT_URL')}?accessToken=${accessToken}`
		)
	}
}
