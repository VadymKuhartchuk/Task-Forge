import { Injectable } from '@nestjs/common'
import { Board } from 'generated/prisma/client'

import { PrismaService } from '@/infrastructure/prisma/prisma.service'

import type { CreateBoardRequest, UpdateBoardRequest } from './dto/requests'

@Injectable()
export class BoardsRepository {
	constructor(private readonly prisma: PrismaService) {}

	findAllByProject(projectId: string): Promise<Board[]> {
		return this.prisma.board.findMany({
			where: { projectId },
			orderBy: { createdAt: 'asc' }
		})
	}

	findOne(id: string): Promise<Board | null> {
		return this.prisma.board.findUnique({
			where: { id }
		})
	}

	create(data: CreateBoardRequest): Promise<Board> {
		return this.prisma.board.create({
			data
		})
	}

	update(id: string, data: UpdateBoardRequest): Promise<Board> {
		return this.prisma.board.update({
			where: { id },
			data
		})
	}

	delete(id: string): Promise<Board> {
		return this.prisma.board.delete({
			where: { id }
		})
	}
}
