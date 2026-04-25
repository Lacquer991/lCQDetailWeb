import {
  Resolver,
  Query,
  Mutation,
  Args,
  Int,
  ResolveField,
  Parent,
} from '@nestjs/graphql';
import { ReviewType } from './graphql/review.type';
import { PaginatedReviewsType } from './graphql/paginated-reviews.type';
import { CreateReviewInput } from './graphql/create-review.input';
import { UpdateReviewInput } from './graphql/update-review.input';
import { ReviewsService } from './reviews.service';
import { ServicesService } from '../services/services.service';
import { ServiceType } from '../services/graphql/service.type';

@Resolver(() => ReviewType)
export class ReviewsResolver {
  constructor(
    private readonly reviewsService: ReviewsService,
    private readonly servicesService: ServicesService,
  ) {}

  @Query(() => PaginatedReviewsType, {
    description: 'Получить все отзывы с пагинацией',
  })
  async reviews(
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedReviewsType> {
    const { data, total } = await this.reviewsService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return { data, page, limit, total, totalPages };
  }

  @Query(() => ReviewType, { description: 'Получить отзыв по ID' })
  async review(
    @Args('id', { type: () => Int, description: 'ID отзыва' }) id: number,
  ): Promise<ReviewType> {
    return this.reviewsService.findOne(id);
  }

  @Query(() => PaginatedReviewsType, {
    description: 'Получить отзывы по услуге',
  })
  async reviewsByService(
    @Args('serviceId', { type: () => Int }) serviceId: number,
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedReviewsType> {
    const { data, total } = await this.reviewsService.findByServicePaginated(
      serviceId,
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return { data, page, limit, total, totalPages };
  }

  @Mutation(() => ReviewType, { description: 'Создать отзыв' })
  async createReview(
    @Args('input') input: CreateReviewInput,
  ): Promise<ReviewType> {
    return this.reviewsService.create(input);
  }

  @Mutation(() => ReviewType, { description: 'Обновить отзыв' })
  async updateReview(
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateReviewInput,
  ): Promise<ReviewType> {
    return this.reviewsService.update(id, input);
  }

  @Mutation(() => ReviewType, { description: 'Удалить отзыв' })
  async removeReview(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<ReviewType> {
    return this.reviewsService.remove(id);
  }

  @ResolveField(() => ServiceType, {
    nullable: true,
    description: 'Услуга отзыва',
  })
  async service(@Parent() review: ReviewType): Promise<ServiceType | null> {
    if (!review.serviceId) return null;
    return this.servicesService.findOne(review.serviceId);
  }
}
