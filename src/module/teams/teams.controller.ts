import { Body, Controller, Param, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/generated/prisma/enums';

@ApiBearerAuth()
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.PARTICIPANT)
  createTeam(
    @Req()
    req: {
      user: {
        userId: string;
        email: string;
        role: string;
      };
    },
    @Body() createTeamDto: CreateTeamDto,
  ) {
    return this.teamsService.createTeam(req.user.userId, createTeamDto);
  }

  @Post(':id/join')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.PARTICIPANT)
  joinTeam(
    @Param('id') teamId: string,
    @Req() req: { user: { userId: string; email: string; role: string } },
  ) {
    return this.teamsService.joinTeam(req.user.userId, teamId);
  }

  @Post(':id/leave')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.PARTICIPANT)
  leaveTeam(
    @Param('id') teamId: string,
    @Req() req: { user: { userId: string; email: string; role: string } },
  ) {
    return this.teamsService.leaveTeam(req.user.userId, teamId);
  }
}
