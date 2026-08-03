import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Role } from 'src/generated/prisma/enums';
import { HackathonService } from './hackathon.service';
import { CreateHackathonDto } from './dto/create-hackathon.dto';
import { Hackathon } from 'src/generated/prisma/client';
import { TeamsService } from '../teams/teams.service';

@ApiBearerAuth()
@Controller('hackaton')
@UseGuards(AuthGuard('jwt'))
export class HackathonController {
  constructor(
    private readonly hackathonService: HackathonService,
    private readonly teamsService: TeamsService,
  ) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles(Role.ORGANIZER)
  createHackathon(@Body() createHackathonDto: CreateHackathonDto) {
    return this.hackathonService.createHackathon(createHackathonDto);
  }

  @Get()
  getAllHackatons() {
    return this.hackathonService.getAllHackathons();
  }

  @Get(':id')
  getHackathonById(@Param('id') id: string): Promise<Hackathon | null> {
    return this.hackathonService.getHackathonById(id);
  }

  @Patch(':id/close')
  @UseGuards(RolesGuard)
  @Roles(Role.ORGANIZER)
  closeHackaton(@Param('id') id: string) {
    return this.hackathonService.closeHackathon(id);
  }

  @Patch(':id/open')
  @UseGuards(RolesGuard)
  @Roles(Role.ORGANIZER)
  openHackaton(@Param('id') id: string) {
    return this.hackathonService.openHackathon(id);
  }

  @Get(':id/teams')
  getTeamsByHackathonId(@Param('id') id: string) {
    return this.teamsService.listTeams(id);
  }
}
