import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type OrgDocument = HydratedDocument<Org>;

@Schema({ timestamps: true })
export class Org {
  @Prop({ required: true, trim: true, unique: true })
  name!: string;
}

export const OrgSchema = SchemaFactory.createForClass(Org);
