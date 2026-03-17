import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Patch,
	Post,
	Query
} from '@nestjs/common'
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger'

import { Protected } from '@/shared/decorators'

import { BoardsService } from './boards.service'
import { CreateBoardRequest, UpdateBoardRequest } from './dto/requests'

@ApiBearerAuth()
@Controller('boards')
export class BoardsController {
	constructor(private readonly boardsService: BoardsService) {}

	@Protected()
	@Get()
	@ApiOperation({ summary: 'Get all boards for project' })
	@ApiResponse({ status: 200, description: 'Boards list' })
	findAllByProject(@Query('projectId') projectId: string) {
		return this.boardsService.findAllByProject(projectId)
	}

	@Protected()
	@Get(':id')
	@ApiOperation({ summary: 'Get board by id' })
	@ApiResponse({ status: 200, description: 'Board found' })
	findOne(@Param('id') id: string) {
		return this.boardsService.findOne(id)
	}

	@Protected()
	@Post()
	@ApiOperation({ summary: 'Create new board' })
	@ApiResponse({ status: 201, description: 'Board created' })
	create(@Body() dto: CreateBoardRequest) {
		return this.boardsService.create(dto)
	}

	@Protected()
	@Patch(':id')
	@ApiOperation({ summary: 'Update board' })
	@ApiResponse({ status: 200, description: 'Board updated' })
	update(@Param('id') id: string, @Body() dto: UpdateBoardRequest) {
		return this.boardsService.update(id, dto)
	}

	@Protected()
	@Delete(':id')
	@ApiOperation({ summary: 'Delete board' })
	@ApiResponse({ status: 200, description: 'Board deleted' })
	delete(@Param('id') id: string) {
		return this.boardsService.delete(id)
	}
}
