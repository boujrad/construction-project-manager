import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3 } from 'aws-sdk';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class DocumentsService {
  private s3: S3;
  constructor(private prisma: PrismaService, private config: ConfigService) {
    this.s3 = new S3({ region: this.config.get('AWS_REGION') });
  }
  generateKey(tenantId: string, projectId: string, fileName: string) {
    return `${tenantId}/${projectId}/documents/${Date.now()}_${fileName.replace(/\s+/g,'_')}`;
  }
  async createMetadata(data: any) { return this.prisma.document.create({ data }); }
  async validateDocument(docId: string, userId: string, valid: boolean) {
    return this.prisma.document.update({ where:{id:docId}, data:{ status: valid ? 'VALIDATED':'REJECTED', validatedBy:userId, validationDate:new Date() } });
  }
}
