import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.review.findMany({
      include: { service: true },
      orderBy: { createdAt: 'desc' },
    });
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
    return await this.prisma.review.create({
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

    return await this.prisma.review.update({
      where: { id },
      data: {
        ...(dto.author && { author: dto.author }),
        ...(dto.text && { text: dto.text }),
        ...(dto.rating && { rating: dto.rating }),
        ...(dto.serviceId && {
          service: { connect: { id: dto.serviceId } },
        }),
      },
      include: { service: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return await this.prisma.review.delete({ where: { id } });
  }
}
