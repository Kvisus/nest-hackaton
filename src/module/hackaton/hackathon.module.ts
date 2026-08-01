import { Module } from '@nestjs/common';
import { HackathonController } from './hackathon.controller';
import { HackathonService } from './hackathon.service';
import { TeamsModule } from '../teams/teams.module';
import { CommonModule } from '../../common/common.module';

@Module({
  imports: [TeamsModule, CommonModule],
  controllers: [HackathonController],
  providers: [HackathonService],
})
export class HackatonModule {}
