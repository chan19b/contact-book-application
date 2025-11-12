import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Org } from '../orgs/schemas/org.schema';
import { Contact } from '../contacts/schemas/contact.schema';
import { User } from '../auth/user.schema';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeedService {
  constructor(
    @InjectModel(Org.name) private orgModel: Model<Org>,
    @InjectModel(Contact.name) private contactModel: Model<Contact>,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}

  async seedData() {
    // Check if data already exists
    const orgCount = await this.orgModel.countDocuments();
    if (orgCount > 0) return;

    // Create demo users
    const hashedPassword = await bcrypt.hash('password', 10);
    await this.userModel.create([
      { email: 'demo@example.com', password: hashedPassword },
      { email: 'admin@example.com', password: hashedPassword },
      { email: 'user@example.com', password: hashedPassword }
    ]);

    // Create 5 organizations
    const orgs = await this.orgModel.create([
      { name: 'Tech Solutions Inc' },
      { name: 'Marketing Pro Ltd' },
      { name: 'Finance Corp' },
      { name: 'Healthcare Plus' },
      { name: 'Education Hub' }
    ]);

    // Create 10 contacts for each organization with unique names
    const contacts: any[] = [];
    const namesByOrg = [
      // Tech Solutions Inc
      [['Alex', 'Chen'], ['Maria', 'Rodriguez'], ['James', 'Wilson'], ['Priya', 'Patel'], ['Robert', 'Taylor'], 
       ['Sophie', 'Anderson'], ['Michael', 'Brown'], ['Elena', 'Volkov'], ['Daniel', 'Kim'], ['Rachel', 'Green']],
      // Marketing Pro Ltd
      [['Jessica', 'White'], ['Carlos', 'Lopez'], ['Amanda', 'Clark'], ['Ryan', 'Murphy'], ['Nicole', 'Davis'], 
       ['Kevin', 'Lee'], ['Samantha', 'Hall'], ['Brandon', 'Wright'], ['Ashley', 'Moore'], ['Tyler', 'King']],
      // Finance Corp
      [['Jennifer', 'Adams'], ['Matthew', 'Baker'], ['Laura', 'Nelson'], ['Christopher', 'Hill'], ['Michelle', 'Scott'], 
       ['Andrew', 'Turner'], ['Stephanie', 'Phillips'], ['Joshua', 'Campbell'], ['Rebecca', 'Parker'], ['David', 'Evans']],
      // Healthcare Plus
      [['Sarah', 'Collins'], ['Mark', 'Stewart'], ['Lisa', 'Sanchez'], ['Paul', 'Morris'], ['Karen', 'Rogers'], 
       ['Steven', 'Reed'], ['Nancy', 'Cook'], ['Brian', 'Bailey'], ['Sharon', 'Rivera'], ['Gary', 'Cooper']],
      // Education Hub
      [['Linda', 'Richardson'], ['William', 'Cox'], ['Barbara', 'Ward'], ['Richard', 'Torres'], ['Susan', 'Peterson'], 
       ['Joseph', 'Gray'], ['Jessica', 'Ramirez'], ['Thomas', 'James'], ['Helen', 'Watson'], ['Charles', 'Brooks']]
    ];

    orgs.forEach((org, orgIndex) => {
      for (let i = 0; i < 10; i++) {
        const [firstName, lastName] = namesByOrg[orgIndex][i];
        contacts.push({
          firstName,
          lastName,
          email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${org.name.toLowerCase().replace(/\s+/g, '')}.com`,
          phone: `+1-${555 + orgIndex}-${String((i + 1) * 100 + orgIndex).padStart(3, '0')}-${String(1000 + i * 111).slice(-4)}`,
          orgId: org._id
        });
      }
    });

    await this.contactModel.insertMany(contacts);
    console.log('✓ Demo data seeded: 5 organizations with 50 contacts');
  }
}