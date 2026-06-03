import { Controller, Get, Headers, Param } from '@nestjs/common';
import { ProjectsService } from './projects.service';
@Controller('projects')
export class ProjectsController {
  constructor(private service: ProjectsService) {}
  @Get()
  list(@Headers('x-tenant-id') tenantId = '') { return this.service.list(tenantId); }
  @Get(':id')
  get(@Param('id') id: string, @Headers('x-tenant-id') tenantId = '') { return this.service.get(id, tenantId); }
}
