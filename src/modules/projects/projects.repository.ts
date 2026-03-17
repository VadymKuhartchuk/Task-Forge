import { Injectable } from '@nestjs/common'
import { Project } from 'generated/prisma/client'

import { PrismaService } from '@/infrastructure/prisma/prisma.service'

import type { CreateProjectRequest, UpdateProjectRequest } from './dto/requests'

@Injectable()
export class ProjectsRepository {
	constructor(private readonly prisma: PrismaService) {}

	findAll(ownerId: string): Promise<Project[]> {
		return this.prisma.project.findMany({
			where: { ownerId },
			orderBy: { createdAt: 'desc' }
		})
	}

	findOne(id: string): Promise<Project | null> {
		return this.prisma.project.findUnique({
			where: { id }
		})
	}

	create(data: CreateProjectRequest, ownerId: string): Promise<Project> {
		return this.prisma.project.create({
			data: { ...data, ownerId }
		})
	}

	update(id: string, data: UpdateProjectRequest): Promise<Project> {
		return this.prisma.project.update({
			where: { id },
			data
		})
	}

	delete(id: string): Promise<Project> {
		return this.prisma.project.delete({
			where: { id }
		})
	}
}
