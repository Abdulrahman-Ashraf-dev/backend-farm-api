import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// // استدعاء الـ Feature Modules
import { FarmsModule } from './farms/farm.module';
import { SectorsModule } from './sectors/sectors.module';
import { CropsModule } from './crops/crops.module';
import { BlocksModule } from './blocks/block.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    //     // الاتصال بقاعدة البيانات
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'mysql',
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        autoLoadEntities: true,
        synchronize: false, // خليه false عشان عندك DB جاهزة
      }),
    }),

    FarmsModule,
    SectorsModule,
    CropsModule,
    BlocksModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
