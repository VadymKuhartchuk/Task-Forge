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

import { CurrentUser, Protected } from '@/shared/decorators'

import { CommentsService } from './comments.service'
import { CreateCommentRequest, UpdateCommentRequest } from './dto/requests'

@ApiBearerAuth()
@Protected()
@Controller('comments')
export class CommentsController {
	constructor(private readonly commentsService: CommentsService) {}

	@Get()
	@ApiOperation({ summary: 'Get comments list for task' })
	@ApiResponse({ status: 200, description: 'Comments list' })
	findMany(@Query('taskId') taskId: string) {
		return this.commentsService.findAllByTask(taskId)
	}

	@Post()
	@ApiOperation({ summary: 'Create new comment' })
	@ApiResponse({ status: 201, description: 'Comment created' })
	create(@Body() dto: CreateCommentRequest, @CurrentUser() userId: string) {
		return this.commentsService.create(dto, userId)
	}

	@Patch(':id')
	@ApiOperation({ summary: 'Update comment' })
	@ApiResponse({ status: 200, description: 'Comment updated' })
	update(@Param('id') id: string, @Body() dto: UpdateCommentRequest) {
		return this.commentsService.update(id, dto)
	}

	@Delete(':id')
	@ApiOperation({ summary: 'Delete comment' })
	@ApiResponse({ status: 200, description: 'Comment deleted' })
	delete(@Param('id') id: string) {
		return this.commentsService.delete(id)
	}
}
