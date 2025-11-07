import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Org } from './schemas/org.schema';

@Injectable()
export class OrgsService {
  constructor(@InjectModel(Org.name) private model: Model<Org>) {}

  list() {
    return this.model.find().sort({ name: 1 });
  }

  create(name: string) {
    return this.model.create({ name });
  }

  remove(id: string) {
    return this.model.findByIdAndDelete(id);
  }
}
