import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { UserModule } from './user/user.module';

async function bootstrap() {
   const app = await NestFactory.createMicroservice<MicroserviceOptions>(UserModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.APP_HOST || '127.0.0.1',
      port: parseInt(process.env.PORT || '3002', 10),
    },
  });
  await app.listen();
  console.log('User microservice listening (TCP) on', process.env.PORT );

}
bootstrap();
