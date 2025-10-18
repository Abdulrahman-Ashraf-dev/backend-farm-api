import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WeatherLog } from './Weather-logs.entity';
import { WeatherLogsService } from './weather-logs.service';
import { WeatherLogsController } from './weather-logs.controller';

@Module({
  imports: [TypeOrmModule.forFeature([WeatherLog])],
  providers: [WeatherLogsService],
  controllers: [WeatherLogsController],
  exports: [TypeOrmModule],
})
export class WeatherLogsModule {}
