import { Module } from '@nestjs/common';
import { ReviewsController } from './reviews.controller';
import { ReviewsService } from './reviews.service';
import { ServicesModule } from '../services/services.module';
import { ReviewsApiController } from './reviews-api.controller';

@Module({
  imports: [ServicesModule],
  controllers: [ReviewsController, ReviewsApiController],
  providers: [ReviewsService],
  exports: [ReviewsService],
})
export class ReviewsModule {}
