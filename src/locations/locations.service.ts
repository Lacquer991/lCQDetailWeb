import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';

@Injectable()
export class LocationsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.location.findMany({
      orderBy: { city: 'asc' },
    });
  }

  async findAllPaginated(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.location.findMany({
        skip,
        take: limit,
        orderBy: { city: 'asc' },
      }),
      this.prisma.location.count(),
    ]);
    return { data, total };
  }

  async findOne(id: number) {
    const location = await this.prisma.location.findUnique({ where: { id } });
    if (!location) throw new NotFoundException('Локация не найдена');
    return location;
  }

  async findBookingsByLocation(
    locationId: number,
    page: number,
    limit: number,
  ) {
    await this.findOne(locationId);

    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.booking.findMany({
        where: { locationId },
        skip,
        take: limit,
        include: { user: true, service: true, location: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.booking.count({ where: { locationId } }),
    ]);
    return { data, total };
  }

  create(dto: CreateLocationDto) {
    return this.prisma.location.create({ data: dto });
  }

  async update(id: number, dto: UpdateLocationDto) {
    await this.findOne(id);
    return this.prisma.location.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.booking.deleteMany({ where: { locationId: id } });
    return this.prisma.location.delete({ where: { id } });
  }
}
