import { Module } from '@nestjs/common';
import { ConsultationsService } from './consultations.service';
import { ConsultationsController } from './consultations.controller';
import { ConsultationsApiController } from './consultations-api.controller';
import { ConsultationsResolver } from './consultations.resolver';

@Module({
  controllers: [ConsultationsController, ConsultationsApiController],
  providers: [ConsultationsService, ConsultationsResolver],
  exports: [ConsultationsService],
})
export class ConsultationsModule {}
