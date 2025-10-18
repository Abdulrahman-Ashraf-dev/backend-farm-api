import { DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';

// اقرأ ملف .env الأول
config();

// اطبع القيم للتجربة
console.log('env test ->', {
  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT,
  DB_USER: process.env.DB_USER,
  DB_PASS: process.env.DB_PASS,
  DB_NAME: process.env.DB_NAME,
});

export function typeOrmConfig(): DataSourceOptions {
  return {
    type: 'mysql',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    entities: [__dirname + '/../**/*.entity.{ts,js}'],
    synchronize: false, // true only in dev on empty DB
    logging: process.env.NODE_ENV !== 'production',
  };
}
