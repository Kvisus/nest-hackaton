import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';
import { HackathonStatus } from 'src/generated/prisma/enums';

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  async createTeam(authUserId: string, createTeamDto: CreateTeamDto) {
    const hackathon = await this.prisma.hackathon.findUnique({
      where: {
        id: createTeamDto.hackathonId,
      },
    });

    if (!hackathon) {
      throw new NotFoundException('Hackathon not found');
    }

    if (hackathon.status !== HackathonStatus.OPEN) {
      throw new ConflictException('Hackathon is not open');
    }

    const member = await this.prisma.teamMember.findFirst({
      where: {
        userId: authUserId,
        team: {
          hackathonId: createTeamDto.hackathonId,
        },
      },
    });

    if (member) {
      throw new ConflictException(
        'You are already a member of a team for this hackathon',
      );
    }

    try {
      const team = await this.prisma.$transaction(async (tx) => {
        const team = await tx.team.create({
          data: {
            hackathonId: createTeamDto.hackathonId,
            name: createTeamDto.name,
          },
        });
        await tx.teamMember.create({
          data: {
            userId: authUserId,
            teamId: team.id,
          },
        });
        return team;
      });
      return team;
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException('Team name already exists');
        }
        throw new InternalServerErrorException(
          'Failed to create team due to database error',
          error.message,
        );
      }
      throw new InternalServerErrorException('Failed to create team');
    }
  }

  async joinTeam(authUserId: string, teamId: string) {
    const team = await this.prisma.team.findUnique({
      where: {
        id: teamId,
      },
      include: {
        members: true,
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
        userId: authUserId,
        team: {
          hackathonId: team.hackathonId,
        },
      },
    });

    if (member) {
      throw new ConflictException(
        'You are already a member of a team for this hackathon',
      );
    }

    await this.prisma.teamMember.create({
      data: {
        userId: authUserId,
        teamId: teamId,
      },
    });

    return member;
  }

  async leaveTeam(authUserId: string, teamId: string) {
    const team = await this.prisma.team.findUnique({
      where: {
        id: teamId,
      },
      include: {
        members: true,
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
        userId: authUserId,
        teamId: teamId,
      },
    });

    if (!member) {
      throw new NotFoundException('You are not a member of this team');
    }

    await this.prisma.teamMember.delete({
      where: {
        userId_teamId: {
          userId: authUserId,
          teamId: teamId,
        },
      },
    });

    let message = 'You have left the team successfully';
    if (team.members.length === 1) {
      message =
        'You are the last member of the team and the team has been deleted';
      await this.prisma.team.delete({
        where: {
          id: teamId,
        },
      });
    }

    return {
      message,
    };
  }

  async listTeams(hackathonId: string) {
    const teams = await this.prisma.team.findMany({
      where: {
        hackathonId,
      },
      include: {
        _count: {
          select: {
            members: true,
          },
        },
      },
    });

    return teams;
  }
}
