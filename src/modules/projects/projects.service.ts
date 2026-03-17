import { Injectable, NotFoundException } from '@nestjs/common'
import { Project } from 'generated/prisma/browser'

import { CreateProjectRequest, UpdateProjectRequest } from './dto/requests'
import { ProjectsRepository } from './projects.repository'

@Injectable()
export class ProjectsService {
	constructor(private readonly projectsRepository: ProjectsRepository) {}

	findAll(ownerId: string): Promise<Project[]> {
		return this.projectsRepository.findAll(ownerId)
	}

	async findOne(id: string): Promise<Project> {
		const project = await this.projectsRepository.findOne(id)

		if (!project) {
			throw new NotFoundException('Project not found')
		}

		return project
	}

	create(data: CreateProjectRequest, ownerId: string): Promise<Project> {
		return this.projectsRepository.create(data, ownerId)
	}

	async update(id: string, data: UpdateProjectRequest): Promise<Project> {
		await this.findOne(id)

		return this.projectsRepository.update(id, data)
	}

	async delete(id: string): Promise<Project> {
		await this.findOne(id)

		return this.projectsRepository.delete(id)
	}
}
