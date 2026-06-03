import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}
  list(tenantId: string) { return this.prisma.project.findMany({ where:{tenantId}, include:{units:true,lots:true,tasks:true} }); }
  get(id: string, tenantId: string) { return this.prisma.project.findFirst({ where:{id,tenantId}, include:{units:true,lots:true,tasks:true,documents:true,meetings:true,reservations:true} }); }
}
