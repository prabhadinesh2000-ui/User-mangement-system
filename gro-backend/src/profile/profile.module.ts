import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { RolesGuard } from 'src/auth/roles.guard';

@Module({
  controllers: [ProfileController],
  providers: [ProfileService,RolesGuard]
})
export class ProfileModule {
    
}
