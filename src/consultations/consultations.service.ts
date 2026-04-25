import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateConsultationDto } from './dto/create-consultation.dto';
import { UpdateConsultationDto } from './dto/update-consultation.dto';

@Injectable()
export class ConsultationsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.consultation.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAllPaginated(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.consultation.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.consultation.count(),
    ]);
    return { data, total };
  }

  async findOne(id: number) {
    const consultation = await this.prisma.consultation.findUnique({
      where: { id },
    });
    if (!consultation) throw new NotFoundException('Запись не найдена');
    return consultation;
  }

  create(dto: CreateConsultationDto) {
    return this.prisma.consultation.create({
      data: { name: dto.name, phone: dto.phone },
    });
  }

  async update(id: number, dto: UpdateConsultationDto) {
    await this.findOne(id);

    const data: Prisma.ConsultationUpdateInput = {};
    if (dto.name) data.name = dto.name;
    if (dto.phone) data.phone = dto.phone;

    return this.prisma.consultation.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.consultation.delete({ where: { id } });
  }
}
