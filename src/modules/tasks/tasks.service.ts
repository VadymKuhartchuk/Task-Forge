import { Injectable, NotFoundException } from '@nestjs/common'
import { Task } from 'generated/prisma/browser'

import { CreateTaskRequest, UpdateTaskRequest } from './dto/requests'
import { TasksRepository } from './tasks.repository'

@Injectable()
export class TasksService {
	constructor(private readonly tasksRepository: TasksRepository) {}

	findAllByProject(projectId: string): Promise<Task[]> {
		return this.tasksRepository.findAllByProject(projectId)
	}

	findAllByBoard(boardId: string): Promise<Task[]> {
		return this.tasksRepository.findAllByBoard(boardId)
	}

	async findOne(id: string): Promise<Task> {
		const task = await this.tasksRepository.findOne(id)

		if (!task) {
			throw new NotFoundException('Task not found')
		}

		return task
	}

	async create(data: CreateTaskRequest, reporterId: string): Promise<Task> {
		return this.tasksRepository.create(data, reporterId)
	}

	async update(id: string, data: UpdateTaskRequest): Promise<Task> {
		await this.findOne(id)

		return this.tasksRepository.update(id, data)
	}

	async delete(id: string): Promise<Task> {
		await this.findOne(id)

		return this.tasksRepository.delete(id)
	}
}
