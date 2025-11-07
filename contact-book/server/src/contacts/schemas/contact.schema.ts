import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ContactDocument = HydratedDocument<Contact>;

@Schema({ timestamps: true })
export class Contact {
  @Prop({ required: true, trim: true })
  firstName!: string;

  @Prop({ required: true, trim: true })
  lastName!: string;

  @Prop({ trim: true })
  phone?: string;

  @Prop({ required: true, trim: true, lowercase: true })
  email!: string;

  @Prop({ type: Types.ObjectId, ref: 'Org', required: true })
  orgId!: Types.ObjectId;
}

export const ContactSchema = SchemaFactory.createForClass(Contact);
