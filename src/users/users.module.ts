import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UsersApiController } from './users-api.controller';
import { UsersResolver } from './users.resolver';

@Module({
  controllers: [UsersController, UsersApiController],
  providers: [UsersService, UsersResolver],
  exports: [UsersService],
})
export class UsersModule {}
