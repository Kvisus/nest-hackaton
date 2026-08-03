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
import { Prisma } from 'src/generated/prisma/client';

@Injectable()
export class ProjectService {
  constructor(private readonly prisma: PrismaService) {}

  async createProject(
    userId: string,
    teamId: string,
    createProjectDto: CreateProjectDto,
  ) {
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

    if (team.hackathon.status !== 'OPEN') {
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
    // const existing = await this.prisma.project.findUnique({
    //   where: { teamId },
    // });

    // if (existing)
    //   throw new ConflictException('Project already exists for this team');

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
  ) {}

  async getProject(teamId: string) {
    return await this.prisma.project.findUnique({
      where: {
        teamId,
      },
    });
  }
}
