import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateConsultationDto } from './dto/create-consultation.dto';

@Injectable()
export class ConsultationsService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateConsultationDto) {
    return this.prisma.consultation.create({
      data: {
        name: dto.name,
        phone: dto.phone,
      },
    });
  }

  findAll() {
    return this.prisma.consultation.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async remove(id: number) {
    const c = await this.prisma.consultation.findUnique({ where: { id } });
    if (!c) throw new NotFoundException('Заявка не найдена');

    return this.prisma.consultation.delete({ where: { id } });
  }
}
