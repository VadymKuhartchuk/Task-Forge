import { Module } from '@nestjs/common'

import { SharedModule } from '@/shared/shared.module'

import { BoardsController } from './boards.controller'
import { BoardsRepository } from './boards.repository'
import { BoardsService } from './boards.service'

@Module({
	imports: [SharedModule],
	controllers: [BoardsController],
	providers: [BoardsService, BoardsRepository]
})
export class BoardsModule {}
