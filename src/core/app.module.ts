import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { PrismaModule } from '@/infrastructure/prisma/prisma.module'
import { AuthModule } from '@/modules/auth/auth.module'
import { BoardsModule } from '@/modules/boards/boards.module'
import { CommentsModule } from '@/modules/comments/comments.module'
import { FilesModule } from '@/modules/files/files.module'
import { ProjectsModule } from '@/modules/projects/projects.module'
import { TasksModule } from '@/modules/tasks/tasks.module'
import { UserModule } from '@/modules/user/user.module'

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		PrismaModule,
		AuthModule,
		ProjectsModule,
		BoardsModule,
		TasksModule,
		UserModule,
		FilesModule,
		CommentsModule
	]
})
export class AppModule {}
