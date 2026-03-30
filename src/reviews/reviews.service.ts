import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  private async validateRelations(dto: {
    serviceId?: number;
    userId?: number;
  }) {
    if (dto.serviceId) {
      const service = await this.prisma.service.findUnique({
        where: { id: dto.serviceId },
      });
      if (!service) {
        throw new NotFoundException(
          `Service with ID ${dto.serviceId} not found`,
        );
      }
    }

    if (dto.userId) {
      const user = await this.prisma.user.findUnique({
        where: { id: dto.userId },
      });
      if (!user) {
        throw new NotFoundException(`User with ID ${dto.userId} not found`);
      }
    }
  }

  findAll() {
    return this.prisma.review.findMany({
      include: { service: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAllPaginated(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.review.findMany({
        skip,
        take: limit,
        include: { service: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.review.count(),
    ]);
    return { data, total };
  }

  async findByServicePaginated(serviceId: number, page: number, limit: number) {
    const service = await this.prisma.service.findUnique({
      where: { id: serviceId },
    });
    if (!service)
      throw new NotFoundException(`Service with ID ${serviceId} not found`);

    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.review.findMany({
        where: { serviceId },
        skip,
        take: limit,
        include: { service: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.review.count({ where: { serviceId } }),
    ]);
    return { data, total };
  }

  async findOne(id: number) {
    const review = await this.prisma.review.findUnique({
      where: { id },
      include: { service: true },
    });
    if (!review) throw new NotFoundException('Отзыв не найден');
    return review;
  }

  async create(dto: CreateReviewDto) {
    await this.validateRelations(dto);

    return this.prisma.review.create({
      data: {
        author: dto.author,
        text: dto.text,
        rating: dto.rating,
        service: { connect: { id: dto.serviceId } },
        ...(dto.userId && {
          user: { connect: { id: dto.userId } },
        }),
      },
      include: { service: true },
    });
  }

  async update(id: number, dto: UpdateReviewDto) {
    await this.findOne(id);
    await this.validateRelations(dto);

    const data: Prisma.ReviewUpdateInput = {};

    if (dto.author) data.author = dto.author;
    if (dto.text) data.text = dto.text;
    if (dto.rating) data.rating = dto.rating;
    if (dto.serviceId) data.service = { connect: { id: dto.serviceId } };

    return this.prisma.review.update({
      where: { id },
      data,
      include: { service: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.review.delete({ where: { id } });
  }
}
