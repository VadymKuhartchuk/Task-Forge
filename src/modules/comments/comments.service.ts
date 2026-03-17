import { Injectable, NotFoundException } from '@nestjs/common'
import { Comment } from 'generated/prisma/browser'

import { CommentsRepository } from './comments.repository'
import { CreateCommentRequest, UpdateCommentRequest } from './dto/requests'

@Injectable()
export class CommentsService {
	constructor(private readonly commentsRepository: CommentsRepository) {}

	findAllByTask(taskId: string): Promise<Comment[]> {
		return this.commentsRepository.findAllByTask(taskId)
	}

	async findOne(id: string): Promise<Comment> {
		const comment = await this.commentsRepository.findOne(id)

		if (!comment) {
			throw new NotFoundException('Comment not found')
		}

		return comment
	}

	create(data: CreateCommentRequest, authorId: string): Promise<Comment> {
		return this.commentsRepository.create(data, authorId)
	}

	async update(id: string, data: UpdateCommentRequest): Promise<Comment> {
		await this.findOne(id)

		return this.commentsRepository.update(id, data)
	}

	async delete(id: string): Promise<Comment> {
		await this.findOne(id)

		return this.commentsRepository.delete(id)
	}
}
