export class CreateCapturedInsectDto {
  insectType: string;
  count: number;
  trapId: number;
  capturedAt?: Date;
}
