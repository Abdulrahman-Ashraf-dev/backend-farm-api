import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('weather_logs')
export class WeatherLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  temperature: number;

  @Column()
  wind: number;

  @Column()
  humidity: number;
}
