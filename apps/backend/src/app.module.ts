import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { ProjectsModule } from './projects/projects.module';
import { DocumentsModule } from './documents/documents.module';
@Module({ imports:[ConfigModule.forRoot({isGlobal:true}), PrismaModule, ProjectsModule, DocumentsModule] })
export class AppModule {}
