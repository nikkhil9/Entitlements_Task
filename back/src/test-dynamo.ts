import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, GetCommand } from "@aws-sdk/lib-dynamodb";

async function test() {
  const client = new DynamoDBClient({
    region: "us-east-1",
    endpoint: "http://localhost:8000",
    credentials: {
      accessKeyId: "fakeMyKeyId",
      secretAccessKey: "fakeSecretAccessKey",
    },
  });

  const docClient = DynamoDBDocumentClient.from(client);

  // Put an item
  await docClient.send(new PutCommand({
    TableName: "Entitlements",
    Item: { PK: "TEST#1", SK: "ENTITLEMENT", data: "hello" },
  }));

  // Get the item
  const result = await docClient.send(new GetCommand({
    TableName: "Entitlements",
    Key: { PK: "TEST#1", SK: "ENTITLEMENT" },
  }));

  console.log('Get result:', result);
}

test().catch(console.error);
