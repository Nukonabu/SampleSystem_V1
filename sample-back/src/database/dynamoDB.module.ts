import { Module } from '@nestjs/common';
import { dynamoDBProviders } from './dynamoDB.provider';

@Module({
  providers: [...dynamoDBProviders],
  exports: [...dynamoDBProviders],
})
export class DynamoDBModule {}
