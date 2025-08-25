import { Controller, Get, Param } from '@nestjs/common';
import { DocumentsService } from './documents.service';

@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Get()
  async getAllDocuments() {
    return this.documentsService.findAll();
  }

  @Get(':id')
  async getDocument(@Param('id') id: string) {
    return this.documentsService.findOne(id);
  }
}
