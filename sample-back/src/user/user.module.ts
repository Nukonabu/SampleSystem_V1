import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { UserRepository } from './user.repository';
import { DynamoDBModule } from 'src/database/dynamoDB.module';

@Module({
  imports: [DynamoDBModule],
  controllers: [UserController],
  providers: [UserService, UserRepository],
})
export class UserModule {}
