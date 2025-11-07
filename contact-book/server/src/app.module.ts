import { Module, OnModuleInit } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { OrgsModule } from './orgs/orgs.module';
import { ContactsModule } from './contacts/contacts.module';
import { SeedService } from './seed/seed.service';
import { Org, OrgSchema } from './orgs/schemas/org.schema';
import { Contact, ContactSchema } from './contacts/schemas/contact.schema';

@Module({
  imports: [
    DatabaseModule,
    MongooseModule.forFeature([
      { name: Org.name, schema: OrgSchema },
      { name: Contact.name, schema: ContactSchema },
    ]),
    AuthModule,
    OrgsModule,
    ContactsModule,
  ],
  providers: [SeedService],
})
export class AppModule implements OnModuleInit {
  constructor(private seedService: SeedService) {}

  async onModuleInit() {
    await this.seedService.seedData();
  }
}
