import { Injectable, Logger } from '@nestjs/common';
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from '@aws-sdk/client-s3';
import { randomUUID } from 'crypto';
import { extname } from 'path';

@Injectable()
export class S3Service {
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly endpoint: string;
  private readonly logger = new Logger(S3Service.name);

  constructor() {
    this.endpoint =
      process.env.S3_ENDPOINT || 'https://storage.yandexcloud.net';
    this.bucket = process.env.S3_BUCKET || '';

    this.client = new S3Client({
      endpoint: this.endpoint,
      region: process.env.S3_REGION || 'ru-central1',
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY || '',
        secretAccessKey: process.env.S3_SECRET_KEY || '',
      },
      forcePathStyle: true,
    });
  }

  async upload(
    file: Express.Multer.File,
    folder: string = 'uploads',
  ): Promise<string> {
    const ext = extname(file.originalname);
    const key = `${folder}/${randomUUID()}${ext}`;

    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
      }),
    );

    const url = `${this.endpoint}/${this.bucket}/${key}`;
    this.logger.log(`Uploaded: ${url}`);
    return url;
  }


  async delete(url: string): Promise<void> {
    const key = url.replace(`${this.endpoint}/${this.bucket}/`, '');

    await this.client.send(
      new DeleteObjectCommand({
        Bucket: this.bucket,
        Key: key,
      }),
    );

    this.logger.log(`Deleted: ${key}`);
  }
}
