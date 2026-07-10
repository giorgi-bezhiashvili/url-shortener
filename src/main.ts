import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import mongoose from 'mongoose';
import env from 'dotenv';
env.config();
const mongoUri = process.env.MONGO_URI as string;
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
  console.log(`Server started spinning`);
  await mongoose.connect(mongoUri);
  console.log(`Server connected succesfully`);
}
bootstrap();
