import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { Provider } from '@nestjs/common';

export const DYNAMODB_CLIENT = 'DYNAMODB_CLIENT';
export const DYNAMODOC_CLIENT = 'DYNAMODOC_CLIENT';

export const dynamoDBProviders: Provider[] = [
  {
    provide: DYNAMODB_CLIENT,
    useFactory: () => {
      return new DynamoDBClient({
        region: 'ap-northeast-1',
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
        },
      });
    },
  },
  {
    provide: DYNAMODOC_CLIENT,
    useFactory: (client: DynamoDBClient) =>
      DynamoDBDocumentClient.from(client, {
        unmarshallOptions: {
          wrapNumbers: false,
        },
      }),
    inject: [DYNAMODB_CLIENT],
  },
];
