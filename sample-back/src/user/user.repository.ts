import { Injectable, Inject } from '@nestjs/common';
import { DYNAMODOC_CLIENT } from 'src/database/dynamoDB.provider';
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
} from '@aws-sdk/lib-dynamodb';
import { User_UserDto } from './dto/user.dto';

@Injectable()
export class UserRepository {
  private readonly SAMPLE_USER_TABLE = 'SampleUserTable';

  constructor(
    @Inject(DYNAMODOC_CLIENT)
    private readonly client: DynamoDBDocumentClient,
  ) {}

  async findAll(): Promise<User_UserDto[]> {
    const result = await this.client.send(
      new ScanCommand({
        TableName: this.SAMPLE_USER_TABLE,
      }),
    );

    return (result.Items ?? []) as User_UserDto[];
  }

  async createUser(user: User_UserDto): Promise<void> {
    await this.client.send(
      new PutCommand({
        TableName: this.SAMPLE_USER_TABLE,
        Item: {
          userId: user.userId,
          userName: user.userName,
          age: user.age,
          score: user.score,
        },
        ConditionExpression: 'attribute_not_exists(age)',
      }),
    );
  }
}
