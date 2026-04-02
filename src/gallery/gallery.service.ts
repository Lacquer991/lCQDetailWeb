import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { S3Service } from '../s3/s3.service';
import { CreateGalleryItemDto } from './dto/create-gallery-item.dto';
import { UpdateGalleryItemDto } from './dto/update-gallery-item.dto';

@Injectable()
export class GalleryService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly s3Service: S3Service,
  ) {}

  findAll() {
    return this.prisma.galleryItem.findMany({
      include: { images: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAllPaginated(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.galleryItem.findMany({
        skip,
        take: limit,
        include: { images: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.galleryItem.count(),
    ]);
    return { data, total };
  }

  async findOne(id: number) {
    const item = await this.prisma.galleryItem.findUnique({
      where: { id },
      include: { images: true },
    });
    if (!item) throw new NotFoundException('Элемент галереи не найден');
    return item;
  }

  create(dto: CreateGalleryItemDto) {
    return this.prisma.galleryItem.create({
      data: dto,
      include: { images: true },
    });
  }

  async update(id: number, dto: UpdateGalleryItemDto) {
    await this.findOne(id);
    return this.prisma.galleryItem.update({
      where: { id },
      data: dto,
      include: { images: true },
    });
  }

  async uploadImage(
    galleryItemId: number,
    file: Express.Multer.File,
    alt?: string,
    caption?: string,
  ) {
    await this.findOne(galleryItemId);

    const url = await this.s3Service.upload(file, 'gallery');

    return this.prisma.galleryImage.create({
      data: {
        url,
        alt: alt || null,
        caption: caption || null,
        galleryItemId,
      },
    });
  }

  async deleteImage(imageId: number) {
    const image = await this.prisma.galleryImage.findUnique({
      where: { id: imageId },
    });
    if (!image) throw new NotFoundException('Изображение не найдено');

    await this.s3Service.delete(image.url);

    return this.prisma.galleryImage.delete({ where: { id: imageId } });
  }

  async remove(id: number) {
    const item = await this.findOne(id);

    for (const image of item.images) {
      await this.s3Service.delete(image.url);
    }

    return this.prisma.galleryItem.delete({ where: { id } });
  }
}
