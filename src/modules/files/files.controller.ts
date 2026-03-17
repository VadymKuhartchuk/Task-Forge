import {
	Controller,
	HttpCode,
	Post,
	UploadedFiles,
	UseInterceptors
} from '@nestjs/common'
import { FilesInterceptor } from '@nestjs/platform-express'
import {
	ApiBearerAuth,
	ApiBody,
	ApiConsumes,
	ApiOperation
} from '@nestjs/swagger'

import { Protected } from '@/shared/decorators'

import { FilesService } from './files.service'

@Controller('files')
export class FilesController {
	constructor(private readonly filesService: FilesService) {}

	@ApiBearerAuth()
	@ApiOperation({ summary: 'Upload files' })
	@ApiConsumes('multipart/form-data')
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				files: {
					type: 'array',
					items: {
						type: 'string',
						format: 'binary'
					}
				}
			}
		}
	})
	@HttpCode(200)
	@UseInterceptors(FilesInterceptor('files'))
	@Protected()
	@Post()
	async saveFiles(@UploadedFiles() files: Express.Multer.File[]) {
		return this.filesService.saveFiles(files)
	}
}
