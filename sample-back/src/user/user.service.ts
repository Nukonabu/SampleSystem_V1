import { BadRequestException, Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { SimpleRequest_UserDto, User_UserDto } from './dto/user.dto';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  // User取得処理
  async getUser(): Promise<void> {
    // 空の処理
    await new Promise<void>(() => {});
    return;
  }

  // User全取得処理
  async getUsers(): Promise<SimpleRequest_UserDto<User_UserDto[]>> {
    // DynamoDBのUserテーブルから全データをスキャン
    const users: User_UserDto[] = await this.userRepository.findAll();

    return {
      data: users,
    };
  }

  // User追加処理
  async postUser(user: User_UserDto): Promise<void> {
    try {
      // Userを追加
      await this.userRepository.createUser(user);
    } catch (error) {
      throw new BadRequestException(error);
    }
    return;
  }
}
