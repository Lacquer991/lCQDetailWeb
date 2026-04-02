import { Module } from '@nestjs/common';
import { GalleryService } from './gallery.service';
import { GalleryController } from './gallery.controller';
import { GalleryApiController } from './gallery-api.controller';

@Module({
  controllers: [GalleryController, GalleryApiController],
  providers: [GalleryService],
  exports: [GalleryService],
})
export class GalleryModule {}
