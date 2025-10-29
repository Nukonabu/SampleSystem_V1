import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { SimpleRequest_UserDto, User_UserDto } from './dto/user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('/:id')
  async getUser(): Promise<void> {
    return this.userService.getUser();
  }

  @Get()
  async getUsers(): Promise<SimpleRequest_UserDto<User_UserDto[]>> {
    return this.userService.getUsers();
  }

  @Post()
  async postUser(@Body() user: User_UserDto): Promise<void> {
    return this.userService.postUser(user);
  }
}
