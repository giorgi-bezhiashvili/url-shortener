import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UrlDocument = HydratedDocument<Url>;

@Schema({ timestamps: true })
export class Url {
  @Prop({ required: true, trim: true })
  url!: string;

  @Prop({ unique: true })
  randomSeq!: string;
}

export const UrlSchema = SchemaFactory.createForClass(Url);
