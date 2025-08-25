import { Injectable } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, ScanCommand, GetCommand } from '@aws-sdk/lib-dynamodb';

@Injectable()
export class DocumentsService {
  private client = new DynamoDBClient({ region: 'local' });
  private docClient = DynamoDBDocumentClient.from(this.client);
  private tableName = 'Documents';

  async findAll() {
    const result = await this.docClient.send(new ScanCommand({
      TableName: this.tableName,
    }));
    return result.Items || [];
  }

  async findOne(documentId: string) {
    const result = await this.docClient.send(new GetCommand({
      TableName: this.tableName,
      Key: { id: documentId },
    }));
    return result.Item || null;
  }
}
