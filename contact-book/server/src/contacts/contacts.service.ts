import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Contact } from './schemas/contact.schema';

@Injectable()
export class ContactsService {
  constructor(@InjectModel(Contact.name) private model: Model<Contact>) {}

  list(orgId?: string) {
    const q = orgId ? { orgId: new Types.ObjectId(orgId) } : {};
    return this.model.find(q).sort({ lastName: 1, firstName: 1 });
  }

  create(dto: any) {
    return this.model.create(dto);
  }

  update(id: string, dto: any) {
    return this.model.findByIdAndUpdate(id, dto, { new: true });
  }

  remove(id: string) {
    return this.model.findByIdAndDelete(id);
  }
}
