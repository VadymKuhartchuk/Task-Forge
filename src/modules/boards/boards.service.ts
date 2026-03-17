import { Injectable, NotFoundException } from '@nestjs/common'
import { Board } from 'generated/prisma/browser'

import { BoardsRepository } from './boards.repository'
import { CreateBoardRequest, UpdateBoardRequest } from './dto/requests'

@Injectable()
export class BoardsService {
	constructor(private readonly boardsRepository: BoardsRepository) {}

	findAllByProject(projectId: string): Promise<Board[]> {
		return this.boardsRepository.findAllByProject(projectId)
	}

	async findOne(id: string): Promise<Board> {
		const board = await this.boardsRepository.findOne(id)

		if (!board) {
			throw new NotFoundException('Board not found')
		}

		return board
	}

	create(data: CreateBoardRequest): Promise<Board> {
		return this.boardsRepository.create(data)
	}

	async update(id: string, data: UpdateBoardRequest): Promise<Board> {
		await this.findOne(id)

		return this.boardsRepository.update(id, data)
	}

	async delete(id: string): Promise<Board> {
		await this.findOne(id)

		return this.boardsRepository.delete(id)
	}
}
