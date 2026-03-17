import { Logger, ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { SwaggerModule } from '@nestjs/swagger'
import cookieParser from 'cookie-parser'

import { AppModule } from './core/app.module'
import { getSwaggerConfig, getValidationConfig } from './core/config'

async function bootstrap() {
	const app = await NestFactory.create(AppModule)

	const config = app.get(ConfigService)
	const logger = new Logger()

	const swaggerConfig = getSwaggerConfig()

	const documentFactory = () =>
		SwaggerModule.createDocument(app, swaggerConfig)
	SwaggerModule.setup('/docs', app, documentFactory)

	const port = config.getOrThrow<string>('HTTP_PORT')
	const host = config.getOrThrow<string>('HTTP_HOST')

	app.useGlobalPipes(new ValidationPipe(getValidationConfig()))

	app.use(cookieParser(config.getOrThrow<string>('COOKIES_SECRET')))

	try {
		await app.listen(port)

		logger.log(`Application is running on: ${port}`)
		logger.log(`Swagger: ${host}/docs`)
	} catch (error) {
		logger.error('Error starting the application', error)
		process.exit(1)
	}
}
bootstrap()
