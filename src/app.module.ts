import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NotificationsModule } from './notifications/notifications.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot(),
    NotificationsModule,
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/postify_notifications'),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
