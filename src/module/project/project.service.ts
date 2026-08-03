import {
  ConflictException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { HackathonStatus, Prisma } from 'src/generated/prisma/client';

@Injectable()
export class ProjectService {
  constructor(private readonly prisma: PrismaService) {}

  private async assertCanWriteProject(userId: string, teamId: string) {
    const team = await this.prisma.team.findUnique({
      where: {
        id: teamId,
      },
      include: {
        hackathon: true,
      },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    if (team.hackathon.status !== HackathonStatus.OPEN) {
      throw new ConflictException('Hackathon is not open');
    }

    const member = await this.prisma.teamMember.findFirst({
      where: {
        userId: userId,
        teamId: teamId,
      },
    });

    if (!member) {
      throw new ForbiddenException('You are not a member of this team');
    }
  }

  async createProject(
    userId: string,
    teamId: string,
    createProjectDto: CreateProjectDto,
  ) {
    await this.assertCanWriteProject(userId, teamId);

    try {
      const project = await this.prisma.project.create({
        data: {
          teamId: teamId,
          ...createProjectDto,
        },
      });

      return project;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException('Project already exists for this team');
        }
      }
      throw new InternalServerErrorException('Failed to create project');
    }
  }

  async updateProject(
    userId: string,
    teamId: string,
    updateProjectDto: UpdateProjectDto,
  ) {
    await this.assertCanWriteProject(userId, teamId);

    const existing = await this.prisma.project.findUnique({
      where: { teamId },
    });

    if (!existing) {
      throw new NotFoundException('Project not found');
    }

    const project = await this.prisma.project.update({
      where: { teamId },
      data: updateProjectDto,
    });
    return project;
  }

  async getProject(teamId: string) {
    const project = await this.prisma.project.findUnique({
      where: {
        teamId,
      },
    });
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    return project;
  }
}
