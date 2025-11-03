import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dbOptions } from './config/db';


@Module({
  imports: [TypeOrmModule.forRoot(dbOptions),],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
