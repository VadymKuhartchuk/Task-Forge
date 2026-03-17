import { Injectable } from '@nestjs/common'
import { Comment } from 'generated/prisma/client'

import { PrismaService } from '@/infrastructure/prisma/prisma.service'

import type { CreateCommentRequest, UpdateCommentRequest } from './dto/requests'

@Injectable()
export class CommentsRepository {
	constructor(private readonly prisma: PrismaService) {}

	findAllByTask(taskId: string): Promise<Comment[]> {
		return this.prisma.comment.findMany({
			where: { taskId },
			orderBy: { createdAt: 'asc' }
		})
	}

	findOne(id: string): Promise<Comment | null> {
		return this.prisma.comment.findUnique({
			where: { id }
		})
	}

	create(data: CreateCommentRequest, authorId: string): Promise<Comment> {
		return this.prisma.comment.create({
			data: {
				...data,
				authorId
			}
		})
	}

	update(id: string, data: UpdateCommentRequest): Promise<Comment> {
		return this.prisma.comment.update({
			where: { id },
			data
		})
	}

	delete(id: string): Promise<Comment> {
		return this.prisma.comment.delete({
			where: { id }
		})
	}
}
