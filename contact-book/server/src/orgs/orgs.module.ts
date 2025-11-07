import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module';
import { Org, OrgSchema } from './schemas/org.schema';
import { OrgsController } from './orgs.controller';
import { OrgsService } from './orgs.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Org.name, schema: OrgSchema }]),
    AuthModule,
  ],
  controllers: [OrgsController],
  providers: [OrgsService],
})
export class OrgsModule {}
