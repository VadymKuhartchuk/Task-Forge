import { Injectable, NotFoundException } from '@nestjs/common'
import { Task } from 'generated/prisma/client'

import { PrismaService } from '@/infrastructure/prisma/prisma.service'

import type { CreateTaskRequest, UpdateTaskRequest } from './dto/requests'

@Injectable()
export class TasksRepository {
	constructor(private readonly prisma: PrismaService) {}

	findAllByProject(projectId: string): Promise<Task[]> {
		return this.prisma.task.findMany({
			where: { projectId },
			orderBy: { createdAt: 'desc' }
		})
	}

	findAllByBoard(boardId: string): Promise<Task[]> {
		return this.prisma.task.findMany({
			where: { boardId },
			orderBy: { createdAt: 'asc' }
		})
	}

	async findOne(id: string): Promise<Task> {
		const board = await this.prisma.task.findUnique({
			where: { id }
		})

		if (!board) throw new NotFoundException('Board not found')

		return board
	}

	create(data: CreateTaskRequest, reporterId: string): Promise<Task> {
		return this.prisma.task.create({
			data: {
				...data,
				reporterId
			}
		})
	}

	async update(id: string, data: UpdateTaskRequest): Promise<Task> {
		await this.findOne(id)

		return this.prisma.task.update({
			where: { id },
			data
		})
	}

	async delete(id: string): Promise<Task> {
		await this.findOne(id)

		return this.prisma.task.delete({
			where: { id }
		})
	}
}
