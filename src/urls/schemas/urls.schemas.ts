import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UrlDocument = HydratedDocument<Url>;

@Schema({ timestamps: true })
export class Url {
  @Prop({ required: true, trim: true })
  url!: string;

  @Prop({ unique: true })
  randomSeq!: string;

  @Prop({ default: 0 })
  clickCount!: number;
}

export const UrlSchema = SchemaFactory.createForClass(Url);
