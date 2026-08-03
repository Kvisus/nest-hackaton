import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ProjectService } from './project.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/generated/prisma/enums';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@ApiBearerAuth()
@Controller('teams/:teamId/project')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.PARTICIPANT)
  createProject(
    @Param('teamId') teamId: string,
    @Body() createProjectDto: CreateProjectDto,
    @Req()
    req: {
      user: {
        userId: string;
        email: string;
        role: string;
      };
    },
  ) {
    return this.projectService.createProject(
      req.user.userId,
      teamId,
      createProjectDto,
    );
  }

  @Patch()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.PARTICIPANT)
  updateProject(
    @Param('teamId') teamId: string,
    @Body() updateProjectDto: UpdateProjectDto,
    @Req()
    req: {
      user: {
        userId: string;
        email: string;
        role: string;
      };
    },
  ) {
    return this.projectService.updateProject(
      req.user.userId,
      teamId,
      updateProjectDto,
    );
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  getProject(@Param('teamId') teamId: string) {
    return this.projectService.getProject(teamId);
  }
}
