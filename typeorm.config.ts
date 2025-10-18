import { DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';

config(); // يقرأ ملف .env
console.log('DB_USER:', process.env.DB_USER); // ✅ Check value
console.log('DB_PASS:', process.env.DB_PASS); // ✅ Check password
export const typeOrmConfig: DataSourceOptions = {
  type: 'mysql',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [__dirname + '/../**/*.entity.{ts,js}'],
  synchronize: false,
  logging: true,
};
