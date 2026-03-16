import { Module } from '@nestjs/common';
import { AppController } from './app.controller.dto';
import { UserServices } from './app.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [UserServices],
})
export class AppModule {}
