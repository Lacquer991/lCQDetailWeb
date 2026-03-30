import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UsersApiController } from './users-api.controller';

@Module({
  controllers: [UsersController, UsersApiController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
