import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { ConsultationType } from './graphql/consultation.type';
import { PaginatedConsultationsType } from './graphql/paginated-consultations.type';
import { CreateConsultationInput } from './graphql/create-consultation.input';
import { UpdateConsultationInput } from './graphql/update-consultation.input';
import { ConsultationsService } from './consultations.service';

@Resolver(() => ConsultationType)
export class ConsultationsResolver {
  constructor(private readonly consultationsService: ConsultationsService) {}

  @Query(() => PaginatedConsultationsType, {
    description: 'Получить все заявки с пагинацией',
  })
  async consultations(
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<PaginatedConsultationsType> {
    const { data, total } = await this.consultationsService.findAllPaginated(
      page,
      limit,
    );
    const totalPages = Math.ceil(total / limit);
    return { data, page, limit, total, totalPages };
  }

  @Query(() => ConsultationType, { description: 'Получить заявку по ID' })
  async consultation(
    @Args('id', { type: () => Int, description: 'ID заявки' }) id: number,
  ): Promise<ConsultationType> {
    return this.consultationsService.findOne(id);
  }

  @Mutation(() => ConsultationType, {
    description: 'Оставить заявку на консультацию',
  })
  async requestConsultation(
    @Args('input') input: CreateConsultationInput,
  ): Promise<ConsultationType> {
    return this.consultationsService.create(input);
  }

  @Mutation(() => ConsultationType, { description: 'Обновить заявку' })
  async updateConsultation(
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateConsultationInput,
  ): Promise<ConsultationType> {
    return this.consultationsService.update(id, input);
  }

  @Mutation(() => ConsultationType, { description: 'Удалить заявку' })
  async removeConsultation(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<ConsultationType> {
    return this.consultationsService.remove(id);
  }
}
